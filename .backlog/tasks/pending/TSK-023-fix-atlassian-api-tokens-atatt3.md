---
id: TSK-023
title: Fix: Atlassian API tokens (ATATT3...) are only partly redacted, leaving long token fragments in the Report
status: pending
priority: P3
tags: []
created: 2026-12-04
source: report/RPT-023
depends-on: []
---

# Fix: Atlassian API tokens (ATATT3...) are only partly redacted, leaving long token fragments in the Report

## Description

Add a dedicated Atlassian API token rule to `redactProviderTokens` (src/core/sanitizer.ts:89-121) matching `ATATT` plus the base64url alphabet and the trailing `=`+checksum, so the generic opaque-id rule no longer splits it at `-`/`_`. See RPT-023 for the reproduction.

## Acceptance Criteria

- [ ] A full Atlassian API token (ATATT prefix, base64url body, =checksum) becomes a single placeholder
- [ ] No fragment of the token body or checksum survives sanitize()
- [ ] Tests assert the exact output string for the RPT-023 example
- [ ] pnpm check, pnpm test and pnpm build pass

## Notes

## Learnings

## Progress Log

- [2026-12-04] Created