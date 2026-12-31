---
id: TSK-041
title: Fix: Security workflow has been disabled since June 2026, so CI runs no dependency audit
status: pending
priority: P3
tags: []
created: 2026-12-31
source: report/RPT-040
depends-on: []
---

# Fix: Security workflow has been disabled since June 2026, so CI runs no dependency audit

## Description

GitHub disabled `.github/workflows/security.yml` for inactivity on 2026-06-07, so nothing runs `pnpm audit`. Checked again on 2026-12-31: the state is still `disabled_inactivity`. See RPT-040.

RPT-040 says the audit was clean on 2026-12-28. It is not on 2026-12-31: `pnpm audit` reports one high advisory, GHSA-2xrw-5p2q-h55j (js-yaml >=4.0.0 <4.3.3, uncontrolled resource consumption). js-yaml 4.3.2 comes in through cosmiconfig 9.0.2, used by commitlint and semantic-release. These are dev dependencies only: `pnpm audit --prod` finds nothing, so the published package is not affected. The audit step would fail until this is fixed.

Possible approach:

1. Move js-yaml 4.x to 4.3.3. If an override is needed, limit it to the 4.x range: js-yaml 5.6.2 is also in the tree, through eslint-plugin-n, and a plain `>=4.3.3` could move cosmiconfig to version 5.
2. Move the audit step into `ci.yml` and keep only the schedule in `security.yml`.
3. Enable the workflow with `gh workflow enable security.yml`. This changes repository settings, so it needs someone with write access.

The logs of the failed runs of May and June 2026 have expired (HTTP 410), so their cause can only be found with a new run.

## Acceptance Criteria

- [ ] pnpm audit --audit-level=moderate passes on main, with js-yaml 4.x at 4.3.3 or later in pnpm-lock.yaml
- [ ] pnpm audit runs on every push to main and every pull request, from a workflow that GitHub does not disable for inactivity
- [ ] A scheduled audit still exists
- [ ] The Security workflow is active again, or removed if nothing is left in it
- [ ] A run of the audit on GitHub ends in success and is linked in the progress log
- [ ] pnpm check, pnpm test and pnpm build pass

## Notes

## Learnings

## Progress Log

- [2026-12-31] Created