---
id: TSK-024
title: Fix: AWS secret access keys set with 'aws configure set' are not redacted
status: pending
priority: P2
tags: []
created: 2026-12-07
source: report/RPT-024
depends-on: []
---

# Fix: AWS secret access keys set with 'aws configure set' are not redacted

## Description

Space-separated AWS CLI secrets leak through `sanitize()`. See RPT-024 for the observed output and the rules involved (src/core/sanitizer.ts:51, :131-169, :215, :277).

Approach: add a rule (either in `redactAWSCredentials` or `redactCommandLineSecrets`) that matches `aws_secret_access_key` and `aws_session_token` followed by whitespace and redacts the next shell argument, including `/`, `+` and `=`. Tests assert the exact output string (LRN-011).

## Acceptance Criteria

- [ ] sanitize("aws configure set aws_secret_access_key wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY").text equals "aws configure set aws_secret_access_key [REDACTED_SECRET]"
- [ ] aws configure set aws_session_token <base64 value with / + => redacts the whole value
- [ ] Values that are variable references ($AWS_SECRET) stay unchanged
- [ ] Existing sanitizer tests pass; pnpm check && pnpm test && pnpm build pass

## Notes

## Learnings

## Progress Log

- [2026-12-07] Created