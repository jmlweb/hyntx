---
id: RPT-036
title: hyntx crashes with an unhandled EPIPE stack trace when the reader of its output closes the pipe early
type: bug
severity: low
status: triaged
created: 2026-12-25
triaged: 2026-12-25
task-id: TSK-036
---

### Description

`run` writes the report with `process.stdout.write(output)` (src/cli.ts:218) and nothing in `src/` handles the `error` event of `process.stdout`. When the reader closes the pipe before the report is written, Node raises an unhandled `error` event: the user sees a stack trace, the exit code is 1, and the `--html` file, written after stdout, may be lost.

docs/CLI.md:61 documents piping the JSON report to another program.

### Reproduction

```sh
hyntx --no-llm --format json | true
echo "${PIPESTATUS[@]}"
```

Observed in 5 of 5 runs (hyntx 4.1.17, Node 24):

```
node:events:486
      throw er; // Unhandled 'error' event
      ^
Error: write EPIPE
```

`PIPESTATUS` is `1 0`. A reader that stays open long enough to receive the whole report does not trigger it: `| head -c 20` on a small report exited 0.

### Expected

A closed pipe ends output quietly, as in other command-line tools, with no stack trace.

### Severity

Low: the analysis is done and the history saved by then, but the output looks like a crash.
