---
id: TSK-022
title: Fix: Passwords passed to mongosh/mongodump -p, ldapsearch/ldapmodify -w and smbclient -U user%pass are not redacted
status: complete
priority: P2
tags: []
created: 2026-12-04
source: report/RPT-022
depends-on: []
started: 2026-12-07
completed: 2026-12-07
---

# Fix: Passwords passed to mongosh/mongodump -p, ldapsearch/ldapmodify -w and smbclient -U user%pass are not redacted

## Description

Add tool-scoped short-flag password rules to `redactCommandLineSecrets` (src/core/sanitizer.ts:178-209) for MongoDB shells and tools (`-p`), OpenLDAP clients (`-w`) and `smbclient -U user%pass`, following the redis-cli pattern (LRN-005). See RPT-022 for the reproduction.

## Acceptance Criteria

- [x] mongo/mongosh/mongodump/mongorestore/mongoexport/mongoimport -p <x> passwords are redacted to [REDACTED_SECRET]
- [x] ldapsearch/ldapmodify/ldapadd/ldapdelete/ldappasswd -w <x> passwords are redacted
- [x] smbclient -U user%pass keeps the user and redacts the password
- [x] Rules are scoped to their tool so mkdir -p and ls -w 80 stay intact
- [x] sanitizer tests assert the exact output for every form in RPT-022
- [x] pnpm check, pnpm test and pnpm build pass

## Notes

## Learnings

- LRN-014: LDAP -w accepts a glued password; mongo -p is never the port
- LRN-015: Tool-scoped flag rules need a quote-aware span: LDAP filters contain & and |
## Progress Log

- [2026-12-04] Created
- [2026-12-07] Started
- [2026-12-07] criterion 1 — evidence: pnpm vitest run src/core/sanitizer.test.ts (RPT-022 block, mongo/mongosh/mongodump/mongorestore/mongoexport/mongoimport -p cases) → 233 passed (2026-12-07)
- [2026-12-07] criterion 2 — evidence: pnpm vitest run src/core/sanitizer.test.ts (ldapsearch/ldapmodify/ldapadd/ldapdelete/ldappasswd -w cases) → 233 passed (2026-12-07)
- [2026-12-07] criterion 3 — evidence: pnpm vitest run src/core/sanitizer.test.ts (smbclient -U admin%pw, quoted DOM\\admin%pw, --user=) → output keeps admin% and redacts password, 233 passed (2026-12-07)
- [2026-12-07] criterion 4 — evidence: unchanged-input tests mkdir -p, ls -w 80, fold -w 80 after a pipe, ldapsearch -W, mongosh --port, smbclient -U admin → 233 passed (2026-12-07)
- [2026-12-07] criterion 5 — evidence: toBe assertions for all 7 RPT-022 lines; node dist/index.js sanitize repro → every line redacted (2026-12-07)
- [2026-12-07] criterion 6 — evidence: pnpm check → exit 0; pnpm test → 26 files, 565 tests passed; pnpm build → success (Node 22, NODE_ENV unset) (2026-12-07)
- [2026-12-07] Completed
- [2026-12-07] follow-up — evidence: added quote-aware span and docker port-mapping guard; pnpm test → 571 passed; docker run --name mongo -p 27017:27017 unchanged; ldapsearch with "(&(uid=bob))" filter redacted (2026-12-07)