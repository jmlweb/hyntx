---
id: TSK-026
title: Fix: New Relic user API keys (NRAK-) and HubSpot private app tokens (pat-na1-) are not redacted
status: pending
priority: P3
tags: []
created: 2026-12-07
source: report/RPT-026
depends-on: []
---

# Fix: New Relic user API keys (NRAK-) and HubSpot private app tokens (pat-na1-) are not redacted

## Description

Two provider token formats pass through `sanitize()` untouched. See RPT-026 for the observed output.

Approach: add patterns to `redactProviderTokens` (src/core/sanitizer.ts:89): `\bNRAK-[A-Z0-9]{27}\b` and `\bpat-(?:na|eu|ap)\d-[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\b`, each with its own `[REDACTED_<TYPE>]` label. Tests assert exact output strings.

## Acceptance Criteria

- [ ] sanitize('NRAK' + '-7XQ2B9LMPR4TZW8KCV3NJ5HDYF6').text contains no part of the token after NRAK- (exact output asserted)
- [ ] sanitize('pat-na1' + '-0b1c2d3e-4f5a-6b7c-8d9e-0f1a2b3c4d5e') and the pat-eu1- variant are redacted in full (exact output asserted)
- [ ] Words such as pat-tern or NRAK alone are not redacted
- [ ] pnpm check && pnpm test && pnpm build pass

## Notes

Build test fixtures by string concatenation (as in the criteria). GitHub push protection rejected the first push of this backlog entry because it held literal NRAK- and pat-na1- sample tokens.

## Learnings

## Progress Log

- [2026-12-07] Created