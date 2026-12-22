---
id: TSK-017
title: Fix: Docker Hub access tokens (dckr_pat_) and GitLab tokens other than glpat- are not redacted
status: complete
priority: P3
tags: []
created: 2026-11-22
source: report/RPT-017
depends-on: []
started: 2026-12-22
completed: 2026-12-22
---

# Fix: Docker Hub access tokens (dckr_pat_) and GitLab tokens other than glpat- are not redacted

## Description

Add provider rules to `redactProviderTokens` in `src/core/sanitizer.ts`: Docker Hub personal access tokens (`dckr_pat_`) and the GitLab token prefixes beyond `glpat-` (`glrt-`, `gldt-`, `glptt-`, `glcbt-`, `gloas-`). Reproduction and details in RPT-017.

## Acceptance Criteria

- [x] sanitize() replaces bare dckr_pat_ tokens, including ones with - and _, with a [REDACTED_<TYPE>] placeholder
- [x] sanitize() replaces bare GitLab glrt-, gldt-, glptt-, glcbt- and gloas- tokens like glpat- tokens today
- [x] Unit tests in src/core/sanitizer.test.ts cover each prefix in bare form
- [x] pnpm check, pnpm test and pnpm build pass

## Notes

## Learnings

## Progress Log

- [2026-11-22] Created
- [2026-12-22] Started
- [2026-12-22] criterion 1 — evidence: pnpm vitest run src/core/sanitizer.test.ts -t 'Docker Hub and GitLab' → 3 dckr_pat_ cases (alphanumeric, with - and _, ending in -) give exactly [REDACTED_DOCKER_TOKEN]; failed before the fix (2026-12-22)
- [2026-12-22] criterion 2 — evidence: same run → glrt-, gldt-, glptt-, glcbt- and gloas- give exactly [REDACTED_GITLAB_TOKEN], glpat- still does, and a JWT-format glcbt- token is redacted whole, dot-separated segments included; the 6 new-prefix cases and the JWT case failed before the fix (2026-12-22)
- [2026-12-22] criterion 3 — evidence: new describe 'Docker Hub and GitLab tokens' in src/core/sanitizer.test.ts covers each prefix bare → 10 of 12 failed before the fix, 12 of 12 pass after (2026-12-22)
- [2026-12-22] criterion 4 — evidence: pnpm check → exit 0; pnpm test → 623 passed (26 files); pnpm build → exit 0, on Node 22.22.3 (2026-12-22)
- [2026-12-22] Completed