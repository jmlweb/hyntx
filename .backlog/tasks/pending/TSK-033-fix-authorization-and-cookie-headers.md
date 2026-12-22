---
id: TSK-033
title: Fix: Authorization and Cookie headers written as quoted object keys are not redacted
status: pending
priority: P3
tags: []
created: 2026-12-22
source: report/RPT-033
depends-on: []
---

# Fix: Authorization and Cookie headers written as quoted object keys are not redacted

## Description

Let the Authorization and Cookie rules in `redactCommandLineSecrets` (src/core/sanitizer.ts:368-374) accept a quoted header name followed by a quoted value. See RPT-033 for the observed output.

## Acceptance Criteria

- [ ] sanitize redacts the value of a quoted Authorization key (single or double quotes) with a Basic or token scheme and keeps the quotes
- [ ] sanitize redacts the value of a quoted Cookie or Set-Cookie key and keeps the quotes
- [ ] The unquoted header forms and the Bearer output are unchanged
- [ ] Tests in src/core/sanitizer.test.ts assert the exact output string for every RPT-033 example
- [ ] pnpm check, pnpm test and pnpm build pass

## Notes

## Learnings

## Progress Log

- [2026-12-22] Created