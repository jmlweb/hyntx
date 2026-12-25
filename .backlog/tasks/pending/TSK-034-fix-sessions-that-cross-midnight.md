---
id: TSK-034
title: Fix: Sessions that cross midnight are counted twice in daily.json when the period starts on the second day
status: pending
priority: P3
tags: []
created: 2026-12-25
source: report/RPT-034
depends-on: []
---

# Fix: Sessions that cross midnight are counted twice in daily.json when the period starts on the second day

## Description

`startedAt` is the first event inside the period (src/core/session-reader.ts:1139), so a session that began earlier is attributed to the first day of the period, and `mergeDaily` (src/core/history.ts:89) keeps the inflated point for good. See RPT-034 for the reproduction.

Possible approach: have the reader record whether a session has events before `from`, and leave those sessions out of the points passed to `saveDailyHistory` and merged into `Report.daily`. Period metrics can keep counting the part inside the period.

## Acceptance Criteria

- [ ] Running with --from on day 1, then day 2, then day 1 again leaves the same daily.json totals as a single run from day 1, for a session that crosses midnight
- [ ] A session that started before the period adds no session, turn, tool call or token count to a stored day it did not start on
- [ ] A partly pruned day still does not replace a more complete stored one
- [ ] docs/SPECS.md states how a session that began before the period is attributed
- [ ] Tests cover the RPT-034 two-session case
- [ ] pnpm check, pnpm test and pnpm build pass

## Notes

## Learnings

## Progress Log

- [2026-12-25] Created