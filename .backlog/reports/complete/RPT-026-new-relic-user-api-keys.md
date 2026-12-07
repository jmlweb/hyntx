---
id: RPT-026
title: New Relic user API keys (NRAK-) and HubSpot private app tokens (pat-na1-) are not redacted
type: security
severity: medium
status: triaged
created: 2026-12-07
triaged: 2026-12-07
task-id: TSK-026
---

## Observed

`sanitize()` (src/core/sanitizer.ts:877) returns these provider tokens unchanged:

```
NRAK-<27 uppercase alphanumerics>            => unchanged
pat-na1-<lowercase hex UUID>                 => unchanged
pat-eu1-<lowercase hex UUID>                 => unchanged
```

(Sample values are written as concatenations below so secret scanners do not flag this file. Shapes: New Relic user keys are `NRAK-` + 27 uppercase alphanumerics; HubSpot private app tokens are `pat-<region>-` + a UUID.)

## Why

`redactProviderTokens` (src/core/sanitizer.ts:89) has no pattern for either prefix. The generic `redactOpaqueIds` (src/core/sanitizer.ts:277) does not catch them either: the New Relic body is single-case and the HubSpot body is split into UUID groups by `-`. Square tokens are already tracked in TSK-019 and are not part of this report.

## Reproduction

```ts
import { sanitize } from './src/core/sanitizer.js';
sanitize('NRAK' + '-7XQ2B9LMPR4TZW8KCV3NJ5HDYF6').text; // unchanged
sanitize('pat-na1' + '-0b1c2d3e-4f5a-6b7c-8d9e-0f1a2b3c4d5e').text; // unchanged
```

## Expected

Both redacted in full, e.g. `[REDACTED_NEWRELIC_KEY]` and `[REDACTED_HUBSPOT_TOKEN]` (or another `[REDACTED_<TYPE>]` label), with no part of the token left in the output.
