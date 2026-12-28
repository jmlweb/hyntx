---
id: RPT-039
title: Projects outside home with the same folder name are merged, and one project's deny rules are ignored
type: bug
severity: low
status: triaged
created: 2026-12-28
triaged: 2026-12-28
task-id: TSK-039
---

### Description

For a project outside the home directory, `deriveProjectName` returns `basename(cwd)` (src/core/session-reader.ts:173). `/work/clientA/api` and `/work/clientB/api` are both named `api`, and everything keyed by project name merges them:

- `metrics.byProject` shows one row for two projects.
- `projectDirs` in src/cli.ts:170-172 is built with `Object.fromEntries`, so only the directory of the last session with that name is kept. `loadAllowedRules` and `loadClaudeMdHeadings` never read the other project's settings or CLAUDE.md.

A deny or ask rule in the skipped project is not seen, and hyntx suggests an allow rule for the same command. docs/SPECS.md and src/core/permissions.ts say a suggested allow must never meet a deny or ask rule.

### Reproduction

Two directories outside home, `work/clientA/api` and `work/clientB/api`. Only clientA has `.claude/settings.json` with `"deny": ["Bash(gh pr view *)"]`. Each has two sessions with six `gh pr view <n>` calls, and the clientB sessions are later.

Observed with `--no-llm --format json` (hyntx 4.1.18, Node 24):

```
metrics.byProject: [{"project":"api","sessions":4}]
insight: readonly-commands, permission-allow ["Bash(gh pr view *)"] in ~/.claude/settings.json
```

Control, with the clientA logs only: the same command is detected (12 runs in 2 sessions) and no rule is suggested.

RPT-015 is about `--project` not matching such a name. It does not cover two projects sharing one.

### Expected

Two different directories are two projects, and the rules of every project where the command ran are checked.

### Severity

Low: it needs two projects outside home with the same folder name, and Claude Code still applies the deny rule before the suggested allow.
