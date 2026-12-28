---
id: TSK-040
title: Split the large core files to clear the 9 size and complexity lint warnings
status: pending
priority: P3
tags: [refactor, lint, core]
created: 2026-12-28
source: manual
depends-on: []
---

# Split the large core files to clear the 9 size and complexity lint warnings

## Description

@jmlweb/oxlint-config-base 0.3.0 adds size and complexity limits as warnings, and `pnpm lint` reports 9 of them (measured at 4.1.20). They do not fail CI.

- `src/core/session-reader.ts`: max-lines (1149 of 500); `foldSession` at line 928 has 224 lines (limit 150) and complexity 39 (limit 20)
- `src/core/friction.ts`: max-lines (1176); `scoreCorrection` at line 278 has complexity 23
- `src/core/insights.ts`: max-lines (941); the function at line 457 has complexity 24
- `src/report/html.ts`: max-lines (623)
- `src/core/sanitizer.ts`: max-lines (567)

Do one file per commit, starting with session-reader.ts, which has three of the nine. Leave sanitizer.ts for last: it is only slightly over the limit and it redacts secrets, so a split has more risk than benefit.

A `refactor` commit pushed to main publishes a patch release. Live logs change while a comparison runs, so point `HYNTX_CLAUDE_PROJECTS_DIR` at a frozen copy and ignore the generated-at values. Session logs are private: keep the copy out of the repo and delete it afterwards.

## Acceptance Criteria

- [ ] session-reader.ts, friction.ts, insights.ts and html.ts are each at or under 500 lines as counted by max-lines
- [ ] foldSession, scoreCorrection and the function at insights.ts:457 report no complexity or max-lines-per-function warning
- [ ] sanitizer.ts is either split or left whole with the reason recorded in this task
- [ ] No lint rule is disabled or relaxed to reach this
- [ ] JSON, Markdown, terminal and HTML output for a frozen set of logs is identical before and after
- [ ] pnpm check, pnpm build and pnpm test pass, and the AGENTS.md module overview lists any new module

## Notes

## Learnings

## Progress Log

- [2026-12-28] Created