---
id: TSK-023
title: Fix: Atlassian API tokens (ATATT3...) are only partly redacted, leaving long token fragments in the Report
status: complete
priority: P3
tags: []
created: 2026-12-04
source: report/RPT-023
depends-on: []
started: 2026-12-31
completed: 2026-12-31
---

# Fix: Atlassian API tokens (ATATT3...) are only partly redacted, leaving long token fragments in the Report

## Description

Add a dedicated Atlassian API token rule to `redactProviderTokens` (src/core/sanitizer.ts:89-121) matching `ATATT` plus the base64url alphabet and the trailing `=`+checksum, so the generic opaque-id rule no longer splits it at `-`/`_`. See RPT-023 for the reproduction.

## Acceptance Criteria

- [x] A full Atlassian API token (ATATT prefix, base64url body, =checksum) becomes a single placeholder
- [x] No fragment of the token body or checksum survives sanitize()
- [x] Tests assert the exact output string for the RPT-023 example
- [x] pnpm check, pnpm test and pnpm build pass

## Notes

## Learnings

- LRN-022: The Bearer rule leaks what follows an inner = so tokens with a =checksum need a rule before it
## Progress Log

- [2026-12-04] Created
- [2026-12-31] Started
- [2026-12-31] criterion 1 — evidence: pnpm vitest run src/core/sanitizer.test.ts -t Atlassian → 11 passed (9 failed before the rule); six token shapes each give exactly [REDACTED_ATLASSIAN_TOKEN] (2026-12-31)
- [2026-12-31] criterion 2 — evidence: same run → exact output bare, in prose, after Bearer, in an assignment and in JSON; no fragment in curl -u or URL credentials (2026-12-31)
- [2026-12-31] criterion 3 — evidence: the RPT-023 token is asserted with toBe; sanitize() from the built dist/index.js on it → [REDACTED_ATLASSIAN_TOKEN] (2026-12-31)
- [2026-12-31] criterion 4 — evidence: pnpm check && pnpm test && pnpm build → exit 0, 652 tests passed (2026-12-31)
- [2026-12-31] Completed