---
id: RPT-028
title: Bare Resend API keys (re_), Vercel Blob tokens (vercel_blob_rw_) and Supabase secret keys (sb_secret_) are not redacted
type: security
severity: medium
status: triaged
created: 2026-12-13
triaged: 2026-12-13
task-id: TSK-028
---

## Summary

`sanitize` (src/core/sanitizer.ts:948) has no rule for three common secret formats whose random part is split by underscores into segments shorter than 32 characters. The generic fallback in `redactOpaqueIds` (src/core/sanitizer.ts:347-369) only catches an alphanumeric run of 32+ characters with mixed case and a digit, so every segment slips through and the whole token reaches the `Report` (and, with the default engine, Anthropic).

- Resend API key: `re_` + 8 chars + `_` + 24 chars
- Vercel Blob read-write token: `vercel_blob_rw_` + 16 chars + `_` + 30 chars
- Supabase secret API key: `sb_secret_` + random chars with an underscore

They are only redacted when they follow a secret-named assignment such as `RESEND_API_KEY=`, which a pasted curl header or log line often lacks.

## Reproduction

Throwaway vitest file calling the real `sanitize` from main (4.1.13, Node 24.22). Fixtures are built from joined parts:

```
sanitize('re_' + 'Ab3dE5gH' + '_' + 'iJ7lMn9pQr2tUv4xYz6B8c0D').text
sanitize('vercel_blob_rw_' + 'aB3dE5gH7jK9mN1p' + '_' + 'Qr2tUv4xYz6B8c0DeF2gH4jK6mN8pQ').text
sanitize('sb_secret_' + 'N7pQr2tUv4xYz6B8c0DeF2_gH4jK6mN').text
```

Observed output (unchanged input):

Each of the three calls returns its input unchanged: the joined token comes back in full, with no `[REDACTED_...]` marker. (The joined values are not repeated here because GitHub push protection flags them as real secrets, which itself shows the formats are recognisable.)

Control: `RESEND_API_KEY=re_...` gives `RESEND_API_KEY=[REDACTED_SECRET]`.

## Expected

Each bare token is replaced by a `[REDACTED_<TYPE>]` marker, with tests in src/core/sanitizer.test.ts. Anchor the prefixes on a word boundary so ordinary identifiers such as `re_match` or `sb_secret_count` (too short for the random part) are left alone.
