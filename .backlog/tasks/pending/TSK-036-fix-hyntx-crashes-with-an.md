---
id: TSK-036
title: Fix: hyntx crashes with an unhandled EPIPE stack trace when the reader of its output closes the pipe early
status: pending
priority: P4
tags: []
created: 2026-12-25
source: report/RPT-036
depends-on: []
---

# Fix: hyntx crashes with an unhandled EPIPE stack trace when the reader of its output closes the pipe early

## Description

Nothing handles the `error` event of `process.stdout`, so `process.stdout.write(output)` (src/cli.ts:218) ends in an unhandled EPIPE when the reader has closed the pipe. See RPT-036 for the reproduction.

## Acceptance Criteria

- [ ] hyntx --format json --no-llm | true prints no stack trace on stderr
- [ ] A requested --html file is still written when stdout is closed early
- [ ] Stdout errors other than EPIPE are still reported and exit with code 1
- [ ] A test covers a closed stdout pipe
- [ ] pnpm check, pnpm test and pnpm build pass

## Notes

## Learnings

## Progress Log

- [2026-12-25] Created