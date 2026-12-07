---
id: RPT-024
title: AWS secret access keys set with 'aws configure set' are not redacted
type: security
severity: high
status: triaged
created: 2026-12-07
triaged: 2026-12-07
task-id: TSK-024
---

## Observed

`sanitize()` (src/core/sanitizer.ts:877) leaves an AWS secret access key in full when it is passed as a space-separated argument to the AWS CLI, which is how `aws configure set` takes it:

```
"aws configure set aws_secret_access_key wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY"
=> "aws configure set aws_secret_access_key wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY"
```

The same key without `/` happens to be caught by the generic opaque-ID heuristic (`[REDACTED_ID]`), but real AWS secret keys are 40-character base64 strings that usually contain `/` or `+`, so the redaction depends on luck. `aws configure set aws_session_token <long base64>` is currently caught only by the same heuristic.

## Why

- `redactAWSCredentials` (src/core/sanitizer.ts:51-55) only matches access key IDs (`AKIA[0-9A-Z]{16}`), never the secret.
- `redactSecretAssignments` (src/core/sanitizer.ts:131-169) requires `=` or `:` between the name and the value, so `aws_secret_access_key <space> value` does not match.
- The long-flag rule in `redactCommandLineSecrets` (src/core/sanitizer.ts:215) requires a leading `-`/`--`.
- `redactOpaqueIds` (src/core/sanitizer.ts:277) does not treat `/` as part of a token.

The command text lands in friction episodes in the `Report`, which the default engine sends to Anthropic.

## Reproduction

```ts
import { sanitize } from './src/core/sanitizer.js';
sanitize('aws configure set aws_secret_access_key wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY').text;
// unchanged
```

## Expected

`aws configure set aws_secret_access_key [REDACTED_SECRET]` (and the same for `aws_session_token`), whatever characters the value contains.
