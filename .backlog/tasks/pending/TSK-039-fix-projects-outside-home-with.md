---
id: TSK-039
title: Fix: Projects outside home with the same folder name are merged, and one project's deny rules are ignored
status: pending
priority: P4
tags: []
created: 2026-12-28
source: report/RPT-039
depends-on: []
---

# Fix: Projects outside home with the same folder name are merged, and one project's deny rules are ignored

## Description

`deriveProjectName` uses only the basename of the cwd outside home (src/core/session-reader.ts:173), and `projectDirs` (src/cli.ts:170-172) keeps one directory per name. See RPT-039 for the reproduction.

Possible approach: once all sessions are read, add the parent folder to names shared by different project directories (`clientA/api`, `clientB/api`). TSK-015 changes the `--project` matching of the same names, so check that both agree.

## Acceptance Criteria

- [ ] Two directories outside home with the same basename appear as two rows in metrics.byProject, with names a reader can tell apart
- [ ] A deny or ask rule in either project stops the permission suggestion for a command that ran in both
- [ ] A project whose basename is unique keeps its current name
- [ ] Tests cover the RPT-039 case
- [ ] docs/SPECS.md describes how projects outside home are named
- [ ] pnpm check, pnpm test and pnpm build pass

## Notes

## Learnings

## Progress Log

- [2026-12-28] Created