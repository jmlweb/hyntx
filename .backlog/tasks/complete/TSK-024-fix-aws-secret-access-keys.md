---
id: TSK-024
title: Fix: AWS secret access keys set with 'aws configure set' are not redacted
status: complete
priority: P2
tags: []
created: 2026-12-07
source: report/RPT-024
depends-on: []
started: 2026-12-10
completed: 2026-12-10
---

# Fix: AWS secret access keys set with 'aws configure set' are not redacted

## Description

Space-separated AWS CLI secrets leak through `sanitize()`. See RPT-024 for the observed output and the rules involved (src/core/sanitizer.ts:51, :131-169, :215, :277).

Approach: add a rule (either in `redactAWSCredentials` or `redactCommandLineSecrets`) that matches `aws_secret_access_key` and `aws_session_token` followed by whitespace and redacts the next shell argument, including `/`, `+` and `=`. Tests assert the exact output string (LRN-011).

## Acceptance Criteria

- [x] sanitize("aws configure set aws_secret_access_key wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY").text equals "aws configure set aws_secret_access_key [REDACTED_SECRET]"
- [x] aws configure set aws_session_token <base64 value with / + => redacts the whole value
- [x] Values that are variable references ($AWS_SECRET) stay unchanged
- [x] Existing sanitizer tests pass; pnpm check && pnpm test && pnpm build pass

## Notes

## Learnings

- LRN-016: Dev install needs NODE_ENV=development and Node >=22.18 on hustle
- LRN-017: Space-separated secret names need a minimum value length to avoid prose
## Progress Log

- [2026-12-07] Created
- [2026-12-10] Started
- [2026-12-10] criterion 1 — evidence: pnpm exec vitest run src/core/sanitizer.test.ts -t RPT-024 ('redacts the exact example from the report') → pass, exact string 'aws configure set aws_secret_access_key [REDACTED_SECRET]' (2026-12-10)
- [2026-12-10] criterion 2 — evidence: vitest -t RPT-024 session token cases (value with /, + and ==, bare, single-quoted, profile.dev. prefix) → pass, whole value replaced by [REDACTED_SECRET] (2026-12-10)
- [2026-12-10] criterion 3 — evidence: vitest -t RPT-024 'leaves ... unchanged' for $AWS_SECRET, "$AWS_SESSION_TOKEN", ${AWS_SECRET} → pass (2026-12-10)
- [2026-12-10] criterion 4 — evidence: pnpm check → exit 0; pnpm test → 26 files, 584 tests passed; pnpm build → success (Node 24.22.0) (2026-12-10)
- [2026-12-10] Completed