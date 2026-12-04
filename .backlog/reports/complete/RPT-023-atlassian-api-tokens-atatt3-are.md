---
id: RPT-023
title: Atlassian API tokens (ATATT3...) are only partly redacted, leaving long token fragments in the Report
type: security
severity: medium
status: triaged
created: 2026-12-04
triaged: 2026-12-04
task-id: TSK-023
---

## Problem

`redactProviderTokens` (src/core/sanitizer.ts:89-121) has no rule for Atlassian API tokens (Jira/Confluence/Bitbucket Cloud, prefix `ATATT3xFfGF0`, base64url body with `-` and `_`, then `=` and an 8-hex checksum). The only rule that touches them is the generic `redactOpaqueIds` (src/core/sanitizer.ts:225-245), whose alphanumeric run breaks at each `-` and `_`. The token is cut into pieces: the run that meets the 32-char mixed-case bar is redacted, the others stay verbatim. Prefix and fragments of the secret reach the Report and the engine excerpts.

## Reproduction

`pnpm build`, then `sanitize(line).text` from `dist/index.js` on current main (be4cf45):

```
in:  ATATT3xFfGF0T5JNjRz8bXo0v-4M8o7xYzZ8_Q1pYk3EjNcZpQ9xHkR7vLmT2sWqA1bC3dE5fG7hI9jK0lM2nO4pQ6rS8tU0vW2xY4z=A1B2C3D4
out: ATATT3xFfGF0T5JNjRz8bXo0v-4M8o7xYzZ8_[REDACTED_ID]=A1B2C3D4
```

25 random characters of the token body plus the checksum survive. A shorter token, or one with a `-`/`_` every few characters, can survive whole: `ATATT3xFfGF0abcdefghij` comes back unchanged.

## Expected

The whole token, from `ATATT` through the checksum, becomes one placeholder (for example `[REDACTED_ATLASSIAN_TOKEN]`), with a dedicated rule in `redactProviderTokens` using the base64url alphabet plus `=`. Tests should assert the exact output string, not only `toContain`, so a partial redaction fails (see LRN-011).
