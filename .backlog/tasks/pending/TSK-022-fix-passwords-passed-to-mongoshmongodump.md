---
id: TSK-022
title: Fix: Passwords passed to mongosh/mongodump -p, ldapsearch/ldapmodify -w and smbclient -U user%pass are not redacted
status: pending
priority: P2
tags: []
created: 2026-12-04
source: report/RPT-022
depends-on: []
---

# Fix: Passwords passed to mongosh/mongodump -p, ldapsearch/ldapmodify -w and smbclient -U user%pass are not redacted

## Description

Add tool-scoped short-flag password rules to `redactCommandLineSecrets` (src/core/sanitizer.ts:178-209) for MongoDB shells and tools (`-p`), OpenLDAP clients (`-w`) and `smbclient -U user%pass`, following the redis-cli pattern (LRN-005). See RPT-022 for the reproduction.

## Acceptance Criteria

- [ ] mongo/mongosh/mongodump/mongorestore/mongoexport/mongoimport -p <x> passwords are redacted to [REDACTED_SECRET]
- [ ] ldapsearch/ldapmodify/ldapadd/ldapdelete/ldappasswd -w <x> passwords are redacted
- [ ] smbclient -U user%pass keeps the user and redacts the password
- [ ] Rules are scoped to their tool so mkdir -p and ls -w 80 stay intact
- [ ] sanitizer tests assert the exact output for every form in RPT-022
- [ ] pnpm check, pnpm test and pnpm build pass

## Notes

## Learnings

## Progress Log

- [2026-12-04] Created