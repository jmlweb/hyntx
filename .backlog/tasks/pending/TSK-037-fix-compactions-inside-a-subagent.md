---
id: TSK-037
title: Fix: Compactions inside a subagent are counted as main-session context pressure
status: pending
priority: P3
tags: []
created: 2026-12-28
source: report/RPT-037
depends-on: []
---

# Fix: Compactions inside a subagent are counted as main-session context pressure

## Description

The reader records a compaction for every `compact_boundary` and compact-summary record without checking for a sidechain (src/core/session-reader.ts:689-697 and 793-804). See RPT-037 for the reproduction.

Possible approach: skip the compaction event when `record.isSidechain` is true or `ctx.isSubagentFile` is set, as the interruption, command and prompt cases already do.

## Acceptance Criteria

- [ ] A compact_boundary or compact summary record from a subagent file or with isSidechain true produces no context-pressure episode
- [ ] A main-thread compaction in the same session is still counted once, with its own trigger and preTokens
- [ ] docs/SPECS.md says that context-pressure and the compaction metrics cover the main thread only
- [ ] Tests in src/core/session-reader.test.ts cover a subagent compact_boundary with and without a main-thread compaction
- [ ] pnpm check, pnpm test and pnpm build pass

## Notes

## Learnings

## Progress Log

- [2026-12-28] Created