---
id: TSK-044
title: Fix: Compressed IPv6 addresses such as 2001:db8::1 are not redacted
status: pending
priority: P4
tags: []
created: 2026-12-31
source: report/RPT-043
depends-on: []
---

# Fix: Compressed IPv6 addresses such as 2001:db8::1 are not redacted

## Description

The `::` alternatives in `redactIPv6` (src/core/sanitizer.ts:817-824) do not match normal compressed addresses, or leave their prefix visible. See RPT-043 for the observed output.

Possible approach: match a candidate run of hex groups and colons, then confirm it with `isIPv6` from `node:net`. That check also accepts code such as `a::b`, so require something more for short forms, for example a digit in the first group.

## Acceptance Criteria

- [ ] fe80::1, 2001:db8::1, 2a02:9130:84a1::5 and 2001:db8::8a2e:370:7334 are each replaced whole by [REDACTED_IPV6]
- [ ] The full eight-group form is still redacted
- [ ] ::1, std::vector, a::b and times such as 12:30:45 are left unchanged
- [ ] MAC addresses are still labelled [REDACTED_MAC_ADDRESS]
- [ ] Tests in src/core/sanitizer.test.ts cover these cases
- [ ] pnpm check, pnpm test and pnpm build pass

## Notes

## Learnings

## Progress Log

- [2026-12-31] Created