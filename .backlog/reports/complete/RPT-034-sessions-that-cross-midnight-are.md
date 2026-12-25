---
id: RPT-034
title: Sessions that cross midnight are counted twice in daily.json when the period starts on the second day
type: bug
severity: medium
status: triaged
created: 2026-12-25
triaged: 2026-12-25
task-id: TSK-034
---

### Description

`foldSession` sets `startedAt` to the first event inside the analyzed period (`startedAt: first.ts`, src/core/session-reader.ts:1139), because records before `--from` are filtered out by `isWithinPeriod` (src/core/session-reader.ts:552). `computeDailyPoints` in src/core/metrics.ts attributes a session to the day of `startedAt`. A session that began the day before the period therefore counts as a session of the first day of the period.

`mergeDaily` keeps whichever point saw more activity (src/core/history.ts:89), so the inflated point replaces the correct stored one and no later run can lower it. The earlier day already holds the whole session, so its turns, tool calls and tokens are stored twice.

With the default rolling 7-day period, each day becomes the first day of a run once, so a user who runs hyntx daily gets this for every session that crosses midnight.

### Reproduction

Two sessions in one project. S1 has 3 turns (30 output tokens): one at 23:50 on 2026-12-20 and two after midnight. S2 has 3 turns (30 output tokens), all on 2026-12-21. Run three times with the same `HYNTX_HOME`, `--no-llm --format json` and a different `--from`, then print `[date, sessions, turns, output tokens]` from `daily.json`.

Observed (hyntx 4.1.17, Node 24):

```
--from 2026-12-20  [["2026-12-20",1,3,30],["2026-12-21",1,3,30]]
--from 2026-12-21  [["2026-12-20",1,3,30],["2026-12-21",2,5,50]]
--from 2026-12-20  [["2026-12-20",1,3,30],["2026-12-21",2,5,50]]
```

The logs hold 2 sessions, 6 turns and 60 output tokens. The history now says 3 sessions, 8 turns and 80 tokens, and the third run does not repair it.

### Expected

The stored totals do not depend on which periods were analyzed. A session is attributed to one day only, the local day it really started.

### Severity

Medium: wrong persisted trend data in normal use, with no way back except deleting the file.
