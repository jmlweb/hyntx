---
id: TSK-016
title: Fix: Bare Google OAuth access tokens (ya29.) are not redacted
status: complete
priority: P3
tags: []
created: 2026-11-22
source: report/RPT-016
depends-on: []
started: 2026-12-19
completed: 2026-12-19
---

# Fix: Bare Google OAuth access tokens (ya29.) are not redacted

## Description

Add a provider rule for Google OAuth 2.0 access tokens (`ya29.` + base64url) to `redactProviderTokens` in `src/core/sanitizer.ts`, so bare tokens (for example `gcloud auth print-access-token` output) are redacted. Reproduction and details in RPT-016. Coordinate with TSK-012, which covers `Bearer ya29...`.

## Acceptance Criteria

- [x] sanitize() replaces a bare ya29. access token (with ., - and _ in it) with a single [REDACTED_<TYPE>] placeholder
- [x] Bearer ya29... tokens are still fully redacted
- [x] Unit tests in src/core/sanitizer.test.ts cover the bare and Bearer forms
- [x] pnpm check, pnpm test and pnpm build pass

## Notes

## Learnings

- LRN-020: ya29 access-token rule: match dot-separated segments so a trailing sentence period is kept
## Progress Log

- [2026-11-22] Created
- [2026-12-19] Started
- [2026-12-19] criterion 1 — evidence: pnpm vitest run src/core/sanitizer.test.ts -t 'Google OAuth access' → bare ya29. tokens (with ., - and _) become exactly [REDACTED_GOOGLE_TOKEN]; 6 passed (2026-12-19)
- [2026-12-19] criterion 2 — evidence: same run → 'Bearer ya29...' and 'Authorization: Bearer ya29.c...' give exactly 'Bearer [REDACTED_TOKEN]' (2026-12-19)
- [2026-12-19] criterion 3 — evidence: new describe 'Google OAuth access tokens' in src/core/sanitizer.test.ts; failed 3/6 before the fix, 6/6 after (2026-12-19)
- [2026-12-19] criterion 4 — evidence: pnpm check → exit 0; pnpm test → 611 passed (26 files); pnpm build → success, on Node 22.22.3 (2026-12-19)
- [2026-12-19] Completed