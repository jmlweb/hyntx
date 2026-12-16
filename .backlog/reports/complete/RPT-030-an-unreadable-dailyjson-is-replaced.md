---
id: RPT-030
title: An unreadable daily.json is replaced by the current run, losing stored history, while the report claims a .corrupt copy was kept
type: bug
severity: low
status: triaged
created: 2026-12-16
triaged: 2026-12-16
task-id: TSK-030
---

### Description

`loadDailyHistory` (src/core/history.ts:52-57) returns `{ days: [], unreadable: true }` for any read error other than ENOENT (for example EACCES), but only a parse failure sets the file aside as `.corrupt` (src/core/history.ts:69). `saveDailyHistory` (src/core/history.ts:100-110) reloads the file, gets `[]`, ignores `unreadable`, and `writeFileAtomic` (src/core/history.ts:109) renames a fresh file over the old one. Rename only needs write permission on the directory, so a present but unreadable `~/.hyntx/daily.json` (for example left root-owned or mode 000) is silently replaced by the days of the current run. Meanwhile the note in src/core/report.ts:220 tells the user "a copy was kept next to it as .corrupt", which is false in this path.

This contradicts the module contract in src/core/history.ts:46-47 ("A corrupt one is set aside (not overwritten silently)") and loses the history that exists to outlive Claude Code's log retention.

### Reproduction

```sh
mkdir -p /tmp/hx/h2
echo '{"schemaVersion":1,"days":[{"date":"2020-01-01","sessions":3,"turns":5,"toolCalls":7,"tokens":{"input":1,"output":1}}]}' > /tmp/hx/h2/daily.json
chmod 000 /tmp/hx/h2/daily.json
HYNTX_HOME=/tmp/hx/h2 node dist/cli.js --no-llm --days 1 --format json | jq -c '.dataQuality.notes[-1]'
chmod 644 /tmp/hx/h2/daily.json
jq -c '[.days[].date]' /tmp/hx/h2/daily.json; ls /tmp/hx/h2
```

Observed (hyntx 4.1.14, Node 24):

```
"The daily history file could not be read (a copy was kept next to it as .corrupt); trends only cover the logs still on disk."
["2026-12-16"]
daily.json
```

The `2020-01-01` point is gone and no `.corrupt` file exists. Control run with the same file readable keeps it: `["2020-01-01","2026-12-16"]`.

### Expected

When the history file exists but cannot be read, `saveDailyHistory` must not overwrite it (skip the save and warn, or move it aside first), and the note must not claim a `.corrupt` copy unless one was made.

### Severity

Low: needs a history file the user cannot read (wrong owner or mode), the same rare-trigger class as RPT-027, but the result is silent loss of persisted data.
