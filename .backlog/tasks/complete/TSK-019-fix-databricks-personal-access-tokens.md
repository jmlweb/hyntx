---
id: TSK-019
title: Fix: Databricks personal access tokens (dapi...) and Square access tokens (sq0atp-) are not redacted
status: complete
priority: P3
tags: []
created: 2026-11-25
source: report/RPT-019
depends-on: []
started: 2026-12-25
completed: 2026-12-25
---

# Fix: Databricks personal access tokens (dapi...) and Square access tokens (sq0atp-) are not redacted

## Description

Source: RPT-019. Add Databricks and Square rules to `redactProviderTokens` in `src/core/sanitizer.ts`. The opaque-id fallback misses both: the Databricks hex body is glued to the prefix and lowercase-only; the Square body is under 32 characters.

## Acceptance Criteria

- [x] sanitize redacts bare dapi + 32 hex tokens, with or without a -<n> suffix
- [x] sanitize redacts bare sq0atp- + 22 base64url tokens
- [x] Ordinary words followed by hex that do not start with dapi are unchanged
- [x] Sanitizer tests cover both, with samples split to avoid secret scanners
- [x] pnpm check, pnpm test and pnpm build pass

## Notes

## Learnings

## Progress Log

- [2026-11-25] Created
- [2026-12-25] Started
- [2026-12-25] criterion 1 — evidence: pnpm vitest run src/core/sanitizer.test.ts -t 'Databricks and Square' → 3 Databricks cases (no suffix, -2, -13) fail without the rule, pass with it (2026-12-25)
- [2026-12-25] criterion 2 — evidence: pnpm vitest run src/core/sanitizer.test.ts -t 'Databricks and Square' → 3 Square cases (alphanumeric, with - and _, ending in -) fail without the rule, pass with it (2026-12-25)
- [2026-12-25] criterion 3 — evidence: pnpm vitest run src/core/sanitizer.test.ts -t 'Databricks and Square' → 'keeps another word glued to hex' and 'keeps a word that only ends in dapi' pass (2026-12-25)
- [2026-12-25] criterion 4 — evidence: pnpm vitest run src/core/sanitizer.test.ts -t 'Databricks and Square' → 10 passed; sample tokens are joined at runtime (2026-12-25)
- [2026-12-25] criterion 5 — evidence: pnpm check → exit 0; pnpm test → 633 passed in 26 files; pnpm build → exit 0 (Node 22.23.4) (2026-12-25)
- [2026-12-25] Completed