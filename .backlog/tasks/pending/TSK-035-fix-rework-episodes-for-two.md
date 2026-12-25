---
id: TSK-035
title: Fix: Rework episodes for two files with the same basename share one id, so one verdict dismisses both insights
status: pending
priority: P3
tags: []
created: 2026-12-25
source: report/RPT-035
depends-on: []
---

# Fix: Rework episodes for two files with the same basename share one id, so one verdict dismisses both insights

## Description

The rework episode id uses only the basename of the file (src/core/friction.ts:702), so two files with the same name share an id and one verdict is applied to both insights. See RPT-035 for the reproduction.

Possible approach: derive the key from the full signature or path, for example with a short stable hash appended to the readable part. The id is not sanitized (`UNSANITIZED_KEYS` in src/core/report.ts), so do not put a raw path or command in it.

## Acceptance Criteria

- [ ] Rework episodes for src/a/index.ts and src/b/index.ts in one session have different ids
- [ ] Rejecting one of them leaves the insight for the other with its own verdict
- [ ] Tool-error signatures and denial keys that differ only after the cut length also get different ids
- [ ] Ids stay the same between two runs over the same logs
- [ ] Tests in src/core/friction.test.ts cover each case
- [ ] pnpm check, pnpm test and pnpm build pass

## Notes

## Learnings

## Progress Log

- [2026-12-25] Created