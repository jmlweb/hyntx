---
id: RPT-042
title: Compactions copied into a resumed session are counted again
type: bug
severity: medium
status: triaged
created: 2026-12-31
triaged: 2026-12-31
task-id: TSK-043
---

### Description

docs/SPECS.md says the session reader "drops duplicate records from resumed sessions". User records are deduplicated by uuid (src/core/session-reader.ts:657-661) and assistant records by message id, but a `system` / `compact_boundary` record is pushed as an event with no uuid check (src/core/session-reader.ts:792). When a resumed session's file repeats earlier history under a new session id, its compaction is counted once per file.

The copied boundary also becomes the first event of the resumed session, so `startedAt` moves back to the time of the old compaction. That is the day the session is attributed to.

This is not TSK-037, which covers compactions inside subagents. Both change the same branch.

### Reproduction

Synthetic logs in one project directory:

- `aaaaaaaa-1.jsonl`: typed prompt `u1` at 10:00, reply `m1` at 10:01, `compact_boundary` `c1` at 10:02
- `bbbbbbbb-2.jsonl`: the same three records with the new session id, then a new typed prompt `u2` at 10:30

Observed from `readSessions` at 306a967, as [id, startedAt, turns, compactions]:

```
[ 'aaaaaaaa-1', '2026-12-20T10:00:00.000Z', 1, 1 ]
[ 'bbbbbbbb-2', '2026-12-20T10:02:00.000Z', 1, 1 ]
duplicateRecords: 2
```

The prompt and the reply were dropped as duplicates; the compaction was not. The logs are synthetic: real resumed sessions were not inspected.

### Expected

One compaction in total, `duplicateRecords: 3`, and the second session starting at 10:30.

### Severity

Medium: `detectContextPressure` (src/core/friction.ts) emits an episode for any session with a compaction, at confidence 0.9, so the resumed session gets a false one and the totals are inflated.
