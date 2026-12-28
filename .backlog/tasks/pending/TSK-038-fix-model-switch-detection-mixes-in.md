---
id: TSK-038
title: Fix: Model-switch detection mixes in subagent models and cache writes, so it misses real switches and inflates others
status: pending
priority: P3
tags: []
created: 2026-12-28
source: report/RPT-038
depends-on: []
---

# Fix: Model-switch detection mixes in subagent models and cache writes, so it misses real switches and inflates others

## Description

`Turn.models` and `Turn.tokens` include sidechain messages (src/core/session-reader.ts:1097-1104), but `detectModelSwitches` (src/core/friction.ts:1150-1180) reads them as main-thread data. See RPT-038 for the reproduction.

Possible approach: have the reader also record the main-thread models and main-thread cache writes of each turn, and use those in the detector. Keep `Turn.tokens` as it is, because other metrics depend on it.

## Acceptance Criteria

- [ ] A main-thread switch is detected when a subagent in the previous turn already used the new model
- [ ] Cache tokens written by subagents count neither toward MODEL_SWITCH_MIN_CACHE_WRITE nor toward cacheWriteTokens
- [ ] Turn and session token totals still include subagent usage
- [ ] Tests cover both RPT-038 cases, from log records to episodes
- [ ] pnpm check, pnpm test and pnpm build pass

## Notes

## Learnings

## Progress Log

- [2026-12-28] Created