---
id: TSK-043
title: Fix: Compactions copied into a resumed session are counted again
status: pending
priority: P3
tags: []
created: 2026-12-31
source: report/RPT-042
depends-on: []
---

# Fix: Compactions copied into a resumed session are counted again

## Description

`ingestRecord` pushes every `compact_boundary` record without the uuid check that user records get (src/core/session-reader.ts:792, compare 657-661). A resumed session that repeats earlier history counts the old compaction again and starts at its timestamp. See RPT-042 for the reproduction.

Possible approach: share the `seenUuids` check between user and `compact_boundary` records. TSK-037 changes the same branch to skip subagent compactions, so doing both together avoids a conflict.

## Acceptance Criteria

- [ ] A compact_boundary whose uuid was already read produces no second compaction and adds 1 to duplicateRecords
- [ ] In the RPT-042 case the resumed session has no compaction and starts at its first new record
- [ ] A compact_boundary without a uuid is still counted
- [ ] Two compactions with different uuids more than 2 minutes apart are both counted
- [ ] Tests in src/core/session-reader.test.ts cover the RPT-042 case
- [ ] pnpm check, pnpm test and pnpm build pass

## Notes

## Learnings

## Progress Log

- [2026-12-31] Created