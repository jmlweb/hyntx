---
id: TSK-021
title: Fix: Passwords passed as openssl pass:, --passphrase, -storepass and archive -P arguments are not redacted
status: complete
priority: P2
tags: []
created: 2026-12-01
source: report/RPT-021
depends-on: []
started: 2026-12-04
completed: 2026-12-04
---

# Fix: Passwords passed as openssl pass:, --passphrase, -storepass and archive -P arguments are not redacted

## Description

Extend `redactCommandLineSecrets` in src/core/sanitizer.ts (lines 178-209) so the password forms in RPT-021 are redacted. Follow the existing tool-scoped pattern used for `docker login`, `sshpass` and `redis-cli` (see LRN-005: scope short flags to their tool). Add cases to src/core/sanitizer.test.ts, including negative cases such as `ssh -p 2222` and `zip -r out.zip dir`.

## Acceptance Criteria

- [x] openssl -passin/-passout pass:<x> values are redacted to [REDACTED_SECRET]
- [x] --passphrase <x> and --passphrase=<x> are redacted
- [x] keytool -storepass/-keypass, zip/unzip -P, 7z -p<x> and htpasswd -b/-nb passwords are redacted
- [x] Short-flag rules are scoped to their tool so unrelated -p/-P flags (ports, paths) stay intact
- [x] sanitizer tests cover every form listed in RPT-021
- [x] pnpm check, pnpm test and pnpm build pass

## Notes

## Learnings

- LRN-012: Local install needs NODE_ENV=development and Node 24
- LRN-013: Command-line secret rules: order and tool anchoring
## Progress Log

- [2026-12-01] Created
- [2026-12-04] Started
- [2026-12-04] criterion 1 — evidence: pnpm exec vitest run src/core/sanitizer.test.ts -t 'tool password arguments' → -passin/-passout pass:<x> (plain and quoted) become pass:[REDACTED_SECRET], 35 passed (2026-12-04)
- [2026-12-04] criterion 2 — evidence: same vitest run → gpg --passphrase <x> and --passphrase=<x> redacted; --passphrase-file/-fd unchanged (2026-12-04)
- [2026-12-04] criterion 3 — evidence: same vitest run → keytool -storepass/-keypass/-srcstorepass/-deststorepass, zip/unzip -P, 7z/7za -p<x>, htpasswd -b/-nb/-cbB/-C 12 -b passwords redacted (2026-12-04)
- [2026-12-04] criterion 4 — evidence: same vitest run → ssh -p 2222, scp -P 2222 a.zip, zip -r, unzip -p, tar -cPf x.zip, 7z a -p (prompt), psql -p 5432, -passin env:/file:, htpasswd without -b all unchanged (2026-12-04)
- [2026-12-04] criterion 5 — evidence: describe 'tool password arguments (RPT-021)' covers all 8 RPT-021 reproduction lines plus variants; 16 of them failed before the fix (2026-12-04)
- [2026-12-04] criterion 6 — evidence: pnpm check && pnpm test && pnpm build (Node 24.22) → check clean, 538 tests passed, build success (2026-12-04)
- [2026-12-04] Completed