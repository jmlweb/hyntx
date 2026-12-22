---
id: RPT-032
title: Passwords assigned to names ending in PASS (DB_PASS=, SMTP_PASS:) are not redacted
type: security
severity: medium
status: triaged
created: 2026-12-22
triaged: 2026-12-22
task-id: TSK-032
---

## Summary

`redactSecretAssignments` recognises password names only when they contain `password`, `passwd`, `passphrase` or `pwd` (src/core/sanitizer.ts:144-145). The other name list (src/core/sanitizer.ts:146-147) has no `pass` either. The common variable names `DB_PASS`, `SMTP_PASS` and `dbPass` therefore keep their value, although docs/SPECS.md says values assigned to secret-looking names are redacted. The value reaches the Report and the interpretation engine.

## Reproduction

Observed output of `sanitize(input).text`:

```
DB_PASS=hunter22 node app.js       -> unchanged
SMTP_PASS: hunter22                -> unchanged
"dbPass": "hunter22"               -> unchanged
DB_PASSWORD=hunter22 node app.js   -> DB_PASSWORD=[REDACTED_SECRET] node app.js (correct)
```

## Expected

A value assigned to a name whose last word is `pass` (`DB_PASS`, `SMTP_PASS`, `dbPass`) is redacted. Prose such as `tests pass: 611` stays readable, and so do names that merely contain the letters, such as `bypass` or `passed`.
