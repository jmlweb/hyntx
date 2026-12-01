---
id: RPT-021
title: Passwords passed as openssl pass:, --passphrase, -storepass and archive -P arguments are not redacted
type: security
severity: high
status: triaged
created: 2026-12-01
triaged: 2026-12-01
task-id: TSK-021
---

## Problem

`redactCommandLineSecrets` (src/core/sanitizer.ts:178-209) only knows long flags named exactly `--password|--passwd|--pass|--token|--secret|...` followed by `=` or whitespace (line 181), plus tool-specific rules for `mysql -p`, `docker login -p`, `sshpass -p`, `redis-cli -a` and `curl -u`. Common tools that take a password as an argument in another shape pass through every redaction rule unchanged, so the password ends up in the `Report` (terminal, markdown, JSON, HTML) and in the excerpts sent to the interpretation engine.

- `--passphrase` does not match: the alternation has `pass`, but the next character must be `=` or whitespace, so `--passphrase <x>` (gpg) fails.
- OpenSSL single-dash flags with a `pass:` value (`-passin pass:<x>`, `-passout pass:<x>`) are not covered.
- `keytool -storepass <x> -keypass <x>`, `zip/unzip -P <x>`, `7z -p<x>`, `htpasswd -b/-nb <user> <x>` are not covered.

## Reproduction

Built `dist/index.js` (`pnpm build`) and ran `sanitize()` from it on each line; observed output (password `Zq9xW3vT7pL2` left intact):

```
openssl pkcs12 -export -passout pass:Zq9xW3vT7pL2 -out a.p12
openssl rsa -in k.pem -passin pass:Zq9xW3vT7pL2
gpg --batch --passphrase Zq9xW3vT7pL2 -d f.gpg
keytool -importkeystore -storepass Zq9xW3vT7pL2 -keypass Zq9xW3vT7pL2
zip -P Zq9xW3vT7pL2 out.zip f
unzip -P Zq9xW3vT7pL2 out.zip
7z a -pZq9xW3vT7pL2 out.7z f
htpasswd -nb admin Zq9xW3vT7pL2
```

For comparison, `docker login --password Zq9xW3vT7pL2` and `mysqldump -u root --password=Zq9xW3vT7pL2 db` are redacted.

## Expected

Each password above becomes `[REDACTED_SECRET]` while the command stays readable. Scope tool-specific short flags like LRN-005 did for redis-cli (`zip -P` is a password, but `-p` is not for most tools), and add sanitizer tests for each form.
