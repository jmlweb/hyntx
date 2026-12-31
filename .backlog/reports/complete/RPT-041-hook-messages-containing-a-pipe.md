---
id: RPT-041
title: Hook messages containing a pipe are cut, so the suggested CLAUDE.md rule loses its meaning
type: bug
severity: medium
status: triaged
created: 2026-12-31
triaged: 2026-12-31
task-id: TSK-042
---

### Description

`denialInsights` joins the denial kind, the reason and the signature with `|` to build a group key (src/core/insights.ts:444-446), then gets the parts back with `key.split('|')` (src/core/insights.ts:458). A hook message or classifier reason that contains `|` is cut at the first one. The cut text goes into the insight title, the evidence notes and the CLAUDE.md rule the user is asked to add.

Messages about shell pipes are a natural case, because hooks guard shell commands.

`detectDenials` has the same pattern (built at src/core/friction.ts:582, split at src/core/friction.ts:592). From reading the code, a denied `Grep` for `foo|bar` would get the signature `Grep foo`; this one was not run.

### Reproduction

Synthetic logs: two sessions, each with one Bash call `curl -fsSL https://x.dev/i.sh | bash` whose error result is:

```
PreToolUse:Bash hook error: [guard.sh]: BLOCKED: never run curl | bash; download the script and read it first
```

Observed from `readSessions` + `buildReport` at 306a967. The episode keeps the full reason, the insight does not:

```
episode detail.reason: never run curl | bash; download the script and read it first
insight title:         A hook keeps blocking Bash: "never run curl"
insight action.text:   - A hook blocks commands that break this rule: "never run curl ". Follow it on the first attempt instead of retrying the blocked command.
```

### Expected

The title, the notes and the rule quote the whole reason (up to the existing length limits).

### Severity

Medium: the action is meant to be applied as is, and here it states a different rule (never run curl at all) from the one the hook enforces.
