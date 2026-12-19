---
id: LRN-020
title: ya29 access-token rule: match dot-separated segments so a trailing sentence period is kept
status: active
tags: [sanitizer, redaction]
task: TSK-016
created: 2026-12-19
---

Google OAuth access tokens are `ya29.` plus base64url, and some forms carry extra dot segments (`ya29.c.b0Aa...`). A plain `[A-Za-z0-9._-]{20,}` class swallows a sentence-ending period. The rule in redactProviderTokens uses `\bya29\.(?=[A-Za-z0-9._-]{20})[A-Za-z0-9_-]+(?:\.[A-Za-z0-9_-]+)*`: the lookahead sets the minimum length, the segment structure keeps a trailing `.` outside the match. `Bearer ya29...` never reaches this rule: redactBearerTokens runs first and yields `Bearer [REDACTED_TOKEN]`.
