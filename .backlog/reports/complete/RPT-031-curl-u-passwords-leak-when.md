---
id: RPT-031
title: curl -u passwords leak when the flag is glued, clustered or follows a quoted & or ;
type: security
severity: medium
status: triaged
created: 2026-12-22
triaged: 2026-12-22
task-id: TSK-031
---

## Summary

The curl rule in `redactCommandLineSecrets` (src/core/sanitizer.ts:363-366) misses the password in three common command shapes:

- The span between `curl` and the flag is `[^|;&\n]*?`, so it stops at an `&` or `;` inside a quoted argument. A quoted URL with two query parameters before `-u` disables the rule.
- The flag must be followed by `=` or whitespace, so the glued form `-uuser:pass` is not matched.
- The flag must be exactly `-u`, so clustered short flags such as `-su user:pass` are not matched.

docs/SPECS.md says sanitization covers `curl -u` style arguments. Bash commands are quoted in episodes, so the plain-text password reaches the Report, its rendered files and the interpretation engine.

## Reproduction

Observed output of `sanitize(input).text`:

```
curl 'https://api.example.com/v1?a=1&b=2' -u admin:hunter22   -> unchanged
curl -H "Accept: a;q=1" -u admin:hunter22 https://x.io        -> unchanged
curl -uadmin:hunter22 https://x.io                            -> unchanged
curl -su admin:hunter22 https://x.io                          -> unchanged
curl -u admin:hunter22 'https://api.example.com/v1?a=1&b=2'   -> curl -u [REDACTED_SECRET] '...' (correct)
```

## Expected

The password is redacted in all five commands. `SPAN_TO_FLAG` (src/core/sanitizer.ts:219) already skips separators inside quotes for the MongoDB, LDAP and smbclient rules and can be reused here.
