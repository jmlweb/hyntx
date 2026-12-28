---
id: RPT-038
title: Model-switch detection mixes in subagent models and cache writes, so it misses real switches and inflates others
type: bug
severity: medium
status: triaged
created: 2026-12-28
triaged: 2026-12-28
task-id: TSK-038
---

### Description

`foldSession` adds the model and the tokens of every assistant message to the current turn, sidechain messages included (src/core/session-reader.ts:1097-1104). `detectModelSwitches` (src/core/friction.ts:1150-1180) reads `turn.models` and `turn.tokens.cacheCreation` as if they described the main thread only. Two wrong results follow:

- A real switch is missed when a subagent in the previous turn already used the new model, because the two turns then share a model.
- Cache tokens written by subagents count as re-written by the switch. They also help a small switch pass the 20,000-token minimum (`MODEL_SWITCH_MIN_CACHE_WRITE`).

### Reproduction

Synthetic logs, one session with two typed prompts each. The main thread uses `opus` in turn 1 and `sonnet` in turn 2. Run with `--no-llm --format json` (hyntx 4.1.18, Node 24).

Case 1, inflated: the main thread writes 500 cache tokens in turn 2 and a `haiku` subagent writes 90,000 in the same turn. Observed:

```
model-switch, confidence 0.85, "1 model switch mid-session re-wrote 91k cache tokens"
```

Case 2, missed: the main thread writes 90,000 cache tokens in turn 2, and a `sonnet` subagent ran in turn 1. Observed:

```
episodes: []
```

### Expected

Case 1 gives no episode, because the switch re-wrote 500 tokens. Case 2 gives one episode of 90k tokens.

### Severity

Medium: wrong in both directions for sessions whose subagents run on another model. The `model-switches` insight ranks its severity by this cache-write total (src/core/insights.ts:943-957).
