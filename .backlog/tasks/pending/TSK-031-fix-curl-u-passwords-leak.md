---
id: TSK-031
title: Fix: curl -u passwords leak when the flag is glued, clustered or follows a quoted & or ;
status: pending
priority: P3
tags: []
created: 2026-12-22
source: report/RPT-031
depends-on: []
---

# Fix: curl -u passwords leak when the flag is glued, clustered or follows a quoted & or ;

## Description

Widen the curl rule in `redactCommandLineSecrets` (src/core/sanitizer.ts:363-366): reuse `SPAN_TO_FLAG` (src/core/sanitizer.ts:219) so quoted separators do not end the span, and accept glued and clustered `-u`. See RPT-031 for the observed output.

## Acceptance Criteria

- [ ] sanitize redacts the -u/--user value of a curl command when a quoted URL or header before the flag contains & or ;
- [ ] sanitize redacts the glued form curl -uuser:pass and clustered short flags such as curl -su user:pass
- [ ] An unquoted |, ; or & still ends the curl command, so a -u flag of the next command is not taken as curl credentials
- [ ] Tests in src/core/sanitizer.test.ts assert the exact output string for every RPT-031 example
- [ ] pnpm check, pnpm test and pnpm build pass

## Notes

## Learnings

## Progress Log

- [2026-12-22] Created