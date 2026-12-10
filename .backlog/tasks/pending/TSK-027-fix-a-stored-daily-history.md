---
id: TSK-027
title: Fix: A stored daily history point missing turns or toolCalls is never replaced, freezing that day in daily.json and Report.daily
status: pending
priority: P4
tags: []
created: 2026-12-10
source: report/RPT-027
depends-on: []
---

# Fix: A stored daily history point missing turns or toolCalls is never replaced, freezing that day in daily.json and Report.daily

## Description

### Description

`isDailyPoint` (src/core/history.ts:25-37) only checks `date`, `sessions` and `tokens`. `magnitude` (src/core/history.ts:74-76) sums `turns + toolCalls + sessions`, so a stored point without `turns` or `toolCalls` yields `NaN`. The comparison at src/core/history.ts:89 is then always false, and `mergeDaily` never replaces that day. The stale point is written back to `~/.hyntx/daily.json` on every run and also lands in `Report.daily` through src/core/report.ts:199, missing fields the `DailyPoint` contract requires.

Only a partly corrupt or hand-edited history file triggers it, hence P4. Fix: validate every numeric `DailyPoint` field as a finite number in `isDailyPoint`; optionally treat a non-finite magnitude as 0. See RPT-027 for the reproduction.

## Acceptance Criteria

- [ ] loadDailyHistory drops a stored point whose numeric DailyPoint fields are missing or not finite numbers
- [ ] saveDailyHistory replaces a partial stored point for a day with the fresh point for that day
- [ ] buildReport never puts a DailyPoint with missing fields in Report.daily
- [ ] A test in src/core/history.test.ts covers a stored point without turns and toolCalls, and pnpm check && pnpm test pass

## Notes

## Learnings

## Progress Log

- [2026-12-10] Created