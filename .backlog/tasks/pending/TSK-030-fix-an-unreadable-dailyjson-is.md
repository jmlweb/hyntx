---
id: TSK-030
title: Fix: An unreadable daily.json is replaced by the current run, losing stored history, while the report claims a .corrupt copy was kept
status: pending
priority: P4
tags: []
created: 2026-12-16
source: report/RPT-030
depends-on: []
---

# Fix: An unreadable daily.json is replaced by the current run, losing stored history, while the report claims a .corrupt copy was kept

## Description

### Description

`loadDailyHistory` (src/core/history.ts:52-57) reports any non-ENOENT read error as `unreadable` without setting the file aside; `saveDailyHistory` (src/core/history.ts:100-110) ignores that flag and atomically renames a fresh file over the old one, so an unreadable `~/.hyntx/daily.json` loses all stored days. The note in src/core/report.ts:220 also claims a `.corrupt` copy was kept, which is false on this path. See RPT-030 for the reproduction.

Fix: distinguish "corrupt (moved aside)" from "unreadable (left in place)" in `LoadedHistory`, make `saveDailyHistory` refuse to replace a file it could not read, and word the note per case.

## Acceptance Criteria

- [ ] saveDailyHistory does not overwrite an existing history file that loadDailyHistory could not read (non-ENOENT read error such as EACCES); it skips the save or sets the file aside first, and the CLI warns on stderr
- [ ] The dataQuality note only mentions a .corrupt copy when one was actually created; an unreadable-but-not-corrupt file gets an accurate note
- [ ] Tests in src/core cover a present-but-unreadable history file: the stored points survive a save and the note is accurate
- [ ] pnpm check && pnpm test && pnpm build pass

## Notes

## Learnings

## Progress Log

- [2026-12-16] Created