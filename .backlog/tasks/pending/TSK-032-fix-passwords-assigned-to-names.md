---
id: TSK-032
title: Fix: Passwords assigned to names ending in PASS (DB_PASS=, SMTP_PASS:) are not redacted
status: pending
priority: P3
tags: []
created: 2026-12-22
source: report/RPT-032
depends-on: []
---

# Fix: Passwords assigned to names ending in PASS (DB_PASS=, SMTP_PASS:) are not redacted

## Description

Extend the secret names in `redactSecretAssignments` (src/core/sanitizer.ts:143-147) to names whose last word is `pass`, without matching prose. See RPT-032 for the observed output.

## Acceptance Criteria

- [ ] sanitize redacts the value in DB_PASS=x, SMTP_PASS: x and "dbPass": "x"
- [ ] Prose such as tests pass: 611 and names such as bypass or passed are left unchanged
- [ ] Variable references such as DB_PASS=$SECRET are left unchanged
- [ ] Tests in src/core/sanitizer.test.ts assert the exact output string for each case
- [ ] pnpm check, pnpm test and pnpm build pass

## Notes

## Learnings

## Progress Log

- [2026-12-22] Created