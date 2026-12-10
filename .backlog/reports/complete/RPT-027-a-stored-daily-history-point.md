---
id: RPT-027
title: A stored daily history point missing turns or toolCalls is never replaced, freezing that day in daily.json and Report.daily
type: bug
severity: low
status: triaged
created: 2026-12-10
triaged: 2026-12-10
task-id: TSK-027
---

## Summary

`isDailyPoint` (src/core/history.ts:25-37) accepts a stored point when it has only `date`, `sessions` and an object `tokens`. `magnitude` (src/core/history.ts:74-76) then adds `point.turns + point.toolCalls + point.sessions`. For a stored point without `turns` or `toolCalls` that sum is `NaN`, and `magnitude(point) >= magnitude(existing)` (src/core/history.ts:89) is always false. `mergeDaily` therefore never replaces that day.

The effect has two parts. `saveDailyHistory` writes the stale point back on every run, so the day is frozen in `~/.hyntx/daily.json` for good. `buildReport` also uses `mergeDaily` (src/core/report.ts:199), so `Report.daily` keeps the partial point (missing fields the `DailyPoint` contract in src/types/index.ts:311-325 requires) and drops the fresh numbers for that day.

The bad point cannot come from a normal v4 write: all `DailyPoint` fields shipped with history v1 in 4.0.0. It comes from a partly corrupt or hand-edited file. That is a boundary the loader already claims to validate: a file that fails validation is supposed to be set aside as `.corrupt` and reported, not half-accepted.

## Reproduction

Throwaway vitest file calling the real `saveDailyHistory`:

1. Write `daily.json` = `{"schemaVersion":1,"days":[{"date":"2026-12-09","sessions":1,"tokens":{}}]}`.
2. Call `saveDailyHistory([{ date: '2026-12-09', sessions: 5, turns: 10, toolCalls: 20, ...all other DailyPoint fields }], file)`.
3. Read the file back.

Observed output:

```
AFTER {"schemaVersion":1,"days":[{"date":"2026-12-09","sessions":1,"tokens":{}}]}
```

Expected: the fresh point (sessions 5, turns 10, toolCalls 20) replaces the stored one.

## Suggested fix

Make `isDailyPoint` check that every numeric `DailyPoint` field is a finite number, so a partial point is filtered out on load. Optionally make `magnitude` treat a non-finite value as 0, so a fresh point always wins over an unusable stored one. Add a test in src/core/history.test.ts.
