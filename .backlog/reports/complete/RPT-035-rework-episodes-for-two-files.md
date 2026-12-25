---
id: RPT-035
title: Rework episodes for two files with the same basename share one id, so one verdict dismisses both insights
type: bug
severity: medium
status: triaged
created: 2026-12-25
triaged: 2026-12-25
task-id: TSK-035
---

### Description

`detectRework` groups edits by full path but builds the episode id from the basename only (`basename(file).replace(/\W+/g, '_')`, src/core/friction.ts:702; `makeId`, src/core/friction.ts:138). `src/a/index.ts` and `src/b/index.ts` reworked in the same session both get `rework:<session>:index_ts`.

Interpretation verdicts are matched by episode id. `validateAnswer` (src/engines/shared.ts) keeps only the first verdict for an id, and `reviewInsight` (src/core/insight-review.ts) applies it to every insight that holds that id. The verdict for one file decides the fate of the other.

Two other ids are cut to a fixed length and can collide in the same way: the repeated tool-error signature (24 characters, src/core/friction.ts:478) and the denial key (40 characters, src/core/friction.ts:602). These two were read in the code, not reproduced.

### Reproduction

One session with 5 typed prompts, each followed by one successful `Edit` of `/srv/app/src/a/index.ts` and one of `/srv/app/src/b/index.ts`.

Observed episodes with `--no-llm --format json` (hyntx 4.1.17, Node 24):

```
["rework:bbbbbbbb:index_ts","src/a/index.ts edited 5 times across 5 prompts"]
["rework:bbbbbbbb:index_ts","src/b/index.ts edited 5 times across 5 prompts"]
```

Then the default engine was run with a stub `claude` on PATH that answers `rejected` for the first episode and `confirmed` for the second. Observed:

```
episodeVerdicts: one entry, "rejected"
rework:bbbbbbbb:src/a/index.ts  state: dismissed
rework:bbbbbbbb:src/b/index.ts  state: dismissed
```

The confirmed insight for `src/b/index.ts` is dismissed.

### Expected

Every episode in a `Report` has a unique id, and each insight is reviewed by its own verdict.

### Severity

Medium: a confirmed finding is dismissed, and basenames such as `index.ts` repeat in most projects.
