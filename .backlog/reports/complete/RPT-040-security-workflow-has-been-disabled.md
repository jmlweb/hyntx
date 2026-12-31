---
id: RPT-040
title: Security workflow has been disabled since June 2026, so CI runs no dependency audit
type: security
severity: medium
status: triaged
created: 2026-12-28
triaged: 2026-12-31
task-id: TSK-041
---

## Summary

GitHub disabled the Security workflow (`.github/workflows/security.yml`) for inactivity on 2026-06-07. Since then neither pushes to main, pull requests nor the weekly schedule run `pnpm audit` or the Snyk scan.

## Evidence

- `gh workflow list --all` shows Security as `disabled_inactivity`; the API gives `updated_at` 2026-06-07.
- Pushes `fe026a7` and `11ed26d` to main ran CI and Release, but not Security.
- The last five runs, all scheduled, from 2026-05-10 to 2026-06-07, ended in failure. The cause of those failures was not investigated.

## Attack vector

A dependency with a known vulnerability can be merged and published without any automated check reporting it.

## Affected components

Dependencies, and the npm package published by the Release workflow.

## Severity

Medium. `pnpm audit --audit-level=moderate` run locally on 2026-12-28 found no known vulnerabilities, so there is no known exposure now.

## Suggested fix

1. Run `gh workflow enable security.yml`, then push or open a pull request and check the result.
2. If it still fails, find out why. The Snyk step has `continue-on-error`, so look at the install and audit steps first.
3. GitHub disables scheduled workflows again after a long period without repository activity, which also stops the push and pull request triggers. Consider moving the audit into `ci.yml` and keeping only the schedule in `security.yml`.
