---
id: RPT-022
title: Passwords passed to mongosh/mongodump -p, ldapsearch/ldapmodify -w and smbclient -U user%pass are not redacted
type: security
severity: high
status: triaged
created: 2026-12-04
triaged: 2026-12-04
task-id: TSK-022
---

## Problem

`redactCommandLineSecrets` (src/core/sanitizer.ts:178-209) has tool-scoped short-flag rules only for `mysql -p`, `docker login -p`, `sshpass -p`, `redis-cli -a` and `curl -u`, and the generic rule at src/core/sanitizer.ts:181 only matches long names (`--password`, `--pass`, ...). Database and directory clients that take the password as a short flag pass through every rule unchanged, so the password lands in the sanitized session model, in report episodes (terminal, markdown, JSON, HTML) and in the excerpts sent to the interpretation engine.

Not covered by TSK-021 (openssl pass:, --passphrase, keytool, zip/unzip -P, 7z -p, htpasswd), which lists other tools.

## Reproduction

`pnpm build`, then `sanitize(line).text` from `dist/index.js` on current main (be4cf45). Every line comes back unchanged:

```
mongosh "mongodb://localhost" -u admin -p Zq9xW3vT7pL2
mongosh -u admin -p Zq9xW3vT7pL2 mydb
mongo --host h -u admin -p Zq9xW3vT7pL2
mongodump -u admin -p Zq9xW3vT7pL2 --db x
ldapsearch -D cn=admin -w Zq9xW3vT7pL2 -b dc=x
ldapmodify -x -D cn=admin,dc=x -w Zq9xW3vT7pL2 -f a.ldif
smbclient -U admin%Zq9xW3vT7pL2 //srv/share
```

For comparison, `mysql -u root -phunter2` becomes `mysql -u root -p[REDACTED_SECRET]` and `redis-cli -a x ping` is redacted.

## Expected

The password after `mongo`/`mongosh`/`mongodump`/`mongorestore`/`mongoexport`/`mongoimport` `-p`, after `ldapsearch`/`ldapmodify`/`ldapadd`/`ldapdelete`/`ldappasswd` `-w`, and the part after `%` in `smbclient -U user%pass` becomes `[REDACTED_SECRET]`. Rules stay scoped to the tool (as LRN-005 did for redis-cli) so `mkdir -p` and `ls -w 80` stay intact. Add tests for each form in `src/core/sanitizer.test.ts`.
