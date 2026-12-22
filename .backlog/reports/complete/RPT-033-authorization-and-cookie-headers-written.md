---
id: RPT-033
title: Authorization and Cookie headers written as quoted object keys are not redacted
type: security
severity: medium
status: triaged
created: 2026-12-22
triaged: 2026-12-22
task-id: TSK-033
---

## Summary

The header rules in `redactCommandLineSecrets` need the colon right after the header name: `\bAuthorization:\s*` (src/core/sanitizer.ts:369) and the `Cookie:` rule that follows it. In JSON, JavaScript and Python the name is quoted (`"Authorization": "Basic ..."`), so a quote sits before the colon and neither rule matches. Basic credentials are base64 of `user:password`, so they are readable by anyone who gets the report. docs/SPECS.md says `Authorization` and `Cookie` headers are covered.

## Reproduction

Observed output of `sanitize(input).text`:

```
{ "Authorization": "Basic YWRtaW46aHVudGVyMjI=" }     -> unchanged
headers={'Authorization': 'token abcdef123456'}       -> unchanged
{"Cookie": "session=abcdef123456"}                    -> unchanged
Authorization: Basic YWRtaW46aHVudGVyMjI=             -> Authorization: [REDACTED_AUTH] (correct)
Cookie: session=abcdef123456                          -> Cookie: [REDACTED_COOKIE] (correct)
```

## Expected

The header value is redacted when the name is a quoted key and the value a quoted string, and the surrounding quotes are kept. Bearer values keep going through the Bearer rule.
