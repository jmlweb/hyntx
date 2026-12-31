---
id: TSK-042
title: Fix: Hook messages containing a pipe are cut, so the suggested CLAUDE.md rule loses its meaning
status: pending
priority: P3
tags: []
created: 2026-12-31
source: report/RPT-041
depends-on: []
---

# Fix: Hook messages containing a pipe are cut, so the suggested CLAUDE.md rule loses its meaning

## Description

`denialInsights` packs the denial, reason and signature into a `|`-joined key and splits it again (src/core/insights.ts:444-458), so a reason with a pipe is cut. `detectDenials` does the same with the signature (src/core/friction.ts:582-592). See RPT-041 for the reproduction.

Possible approach: use the key only for grouping, and read the reason, signature and denial from the first episode or call of each group. `toolErrorInsights` splits its key the same way (src/core/insights.ts:357), so use one approach for the three.

## Acceptance Criteria

- [ ] A hook reason containing | appears whole in the insight title, evidence notes and CLAUDE.md rule, up to the existing length limits
- [ ] A classifier reason containing | is kept whole in the same places
- [ ] A denied Grep call for foo|bar keeps its full signature in the episode
- [ ] Denials that differ only after the | are not grouped together, and equal ones still are
- [ ] Tests cover the RPT-041 case and the Grep signature
- [ ] pnpm check, pnpm test and pnpm build pass

## Notes

## Learnings

## Progress Log

- [2026-12-31] Created