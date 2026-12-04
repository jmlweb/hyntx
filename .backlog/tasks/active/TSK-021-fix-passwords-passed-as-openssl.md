---
id: TSK-021
title: Fix: Passwords passed as openssl pass:, --passphrase, -storepass and archive -P arguments are not redacted
status: active
priority: P2
tags: []
created: 2026-12-01
source: report/RPT-021
depends-on: []
started: 2026-12-04
---

# Fix: Passwords passed as openssl pass:, --passphrase, -storepass and archive -P arguments are not redacted

## Description

Extend `redactCommandLineSecrets` in src/core/sanitizer.ts (lines 178-209) so the password forms in RPT-021 are redacted. Follow the existing tool-scoped pattern used for `docker login`, `sshpass` and `redis-cli` (see LRN-005: scope short flags to their tool). Add cases to src/core/sanitizer.test.ts, including negative cases such as `ssh -p 2222` and `zip -r out.zip dir`.

## Acceptance Criteria

- [ ] openssl -passin/-passout pass:<x> values are redacted to [REDACTED_SECRET]
- [ ] --passphrase <x> and --passphrase=<x> are redacted
- [ ] keytool -storepass/-keypass, zip/unzip -P, 7z -p<x> and htpasswd -b/-nb passwords are redacted
- [ ] Short-flag rules are scoped to their tool so unrelated -p/-P flags (ports, paths) stay intact
- [ ] sanitizer tests cover every form listed in RPT-021
- [ ] pnpm check, pnpm test and pnpm build pass

## Notes

## Learnings

## Progress Log

- [2026-12-01] Created
- [2026-12-04] Started