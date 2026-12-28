---
id: RPT-037
title: Compactions inside a subagent are counted as main-session context pressure
type: bug
severity: medium
status: triaged
created: 2026-12-28
triaged: 2026-12-28
task-id: TSK-037
---

### Description

`ingestRecord` pushes a compaction event for every `compact_boundary` record (src/core/session-reader.ts:793-804), and `ingestUser` does the same for a compact summary (src/core/session-reader.ts:689-697). Neither checks `isSidechain` or `ctx.isSubagentFile`, unlike the interruption, command and prompt cases next to them. A subagent that compacts its own context is therefore counted in `Session.compactions`.

`detectContextPressure` (src/core/friction.ts:745) then reports pressure on the session with confidence 0.9. Its own comment says that subagents "run in their own context, so they say nothing about pressure on the main thread".

Subagents do compact: the Claude Code documentation (https://code.claude.com/docs/en/sub-agents, "Auto-compaction") says these events are logged in the subagent transcript files as `system` / `compact_boundary` records.

### Reproduction

Synthetic logs: a session file with one typed prompt and one reply, and `<session>/subagents/agent-ag1.jsonl` with one reply and one `compact_boundary` record (`isSidechain: true`, `preTokens: 167189`). The main thread never compacts.

Observed with `--no-llm --format json` (hyntx 4.1.18, Node 24):

```
metrics.overall.compactions: 1
episode: context-pressure, confidence 0.9, "Context was compacted 1x (1 turn, 2 assistant messages)"
insight: context-pressure, "Keep sessions task-sized and carry knowledge in files, not in context."
```

### Expected

A compaction inside a subagent produces no `context-pressure` episode or insight.

### Severity

Medium: a false insight with high confidence, and advice that does not apply. Handing large work to subagents is what the user should do to avoid context pressure.
