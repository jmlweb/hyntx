---
id: TSK-013
title: Fix: Google OAuth client secrets (GOCSPX-), Stripe webhook secrets (whsec_) and Slack app tokens (xapp-) are not redacted
status: complete
priority: P3
tags: []
created: 2026-11-13
source: report/RPT-013
depends-on: []
started: 2026-12-16
completed: 2026-12-16
---

# Fix: Google OAuth client secrets (GOCSPX-), Stripe webhook secrets (whsec_) and Slack app tokens (xapp-) are not redacted

## Description

### Description

`redactProviderTokens` (`src/core/sanitizer.ts:86-113`) has no rule for `GOCSPX-`, `whsec_` or `xapp-` credentials, and the opaque-id fallback misses them, so bare occurrences reach the Report unchanged. Add a provider rule for each prefix. See RPT-013.

## Acceptance Criteria

- [x] redactProviderTokens redacts bare GOCSPX- client secrets — evidence: pnpm vitest run src/core/sanitizer.test.ts -t "Stripe webhook" → GOCSPX- case fails before fix, passes after (2026-12-16)
- [x] redactProviderTokens redacts bare whsec_ Stripe webhook secrets — evidence: pnpm vitest run src/core/sanitizer.test.ts -t "Stripe webhook" → whsec_ case fails before fix, passes after (2026-12-16)
- [x] redactProviderTokens redacts bare xapp- Slack app-level tokens — evidence: pnpm vitest run src/core/sanitizer.test.ts -t "Stripe webhook" → xapp- case fails before fix, passes after (2026-12-16)
- [x] Tests in src/core/sanitizer.test.ts cover each prefix bare and after a space-separated label — evidence: sanitizer.test.ts new describe covers each prefix bare, after a space-separated label, after label: and quoted → 3 passed (2026-12-16)
- [x] pnpm check && pnpm test && pnpm build pass — evidence: pnpm check && pnpm test && pnpm build → clean, 605/605 tests, build success (2026-12-16)

## Notes

## Learnings

- LRN-019: Install needs Node 24 (engine-strict vs tsup) and inline comments reflow the sanitizer replace chain
## Progress Log

- [2026-11-13] Created
- [2026-12-16] Started
- [2026-12-16] criterion 1 — evidence: pnpm vitest run src/core/sanitizer.test.ts -t 'Stripe webhook' → GOCSPX- case passes (failed before fix) (2026-12-16)
- [2026-12-16] criterion 2 — evidence: pnpm vitest run src/core/sanitizer.test.ts -t 'Stripe webhook' → whsec_ case passes (failed before fix) (2026-12-16)
- [2026-12-16] criterion 3 — evidence: pnpm vitest run src/core/sanitizer.test.ts -t 'Stripe webhook' → xapp- case passes (failed before fix) (2026-12-16)
- [2026-12-16] criterion 4 — evidence: sanitizer.test.ts 'Google OAuth, Stripe webhook and Slack app-level secrets' covers each prefix bare, after 'label ' and 'label: ', and quoted → 3 passed (2026-12-16)
- [2026-12-16] criterion 5 — evidence: pnpm check && pnpm test && pnpm build → clean, 605/605 tests, build success (2026-12-16)
- [2026-12-16] Completed