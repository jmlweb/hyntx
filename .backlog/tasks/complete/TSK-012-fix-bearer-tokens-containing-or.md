---
id: TSK-012
title: Fix: Bearer tokens containing + / = or ~ are only partly redacted
status: complete
priority: P3
tags: []
created: 2026-11-13
source: report/RPT-012
depends-on: []
started: 2026-12-01
completed: 2026-12-01
---

# Fix: Bearer tokens containing + / = or ~ are only partly redacted

## Description

### Description

`redactBearerTokens` (`src/core/sanitizer.ts:71-74`) stops at the first `+`, `/`, `=` or `~`, so the tail of base64 or b64token bearer tokens leaks into the Report. Widen the character class to the RFC 6750 alphabet. See RPT-012.

## Acceptance Criteria

- [x] redactBearerTokens matches the full RFC 6750 token alphabet ([A-Za-z0-9._~+/-]+=*) after Bearer
- [x] sanitize("Authorization: Bearer abcdefghijklmnopqrstuvwx+yz/0123456789==") returns "Authorization: Bearer [REDACTED_TOKEN]"
- [x] Tests in src/core/sanitizer.test.ts cover base64 tokens with + / = padding and tokens with ~
- [x] pnpm check && pnpm test && pnpm build pass

## Notes

## Learnings

- LRN-011: Local gates need Node 22 and NODE_ENV unset: tsup rejects Node 25, NODE_ENV=production skips devDeps
## Progress Log

- [2026-11-13] Created
- [2026-12-01] Started
- [2026-12-01] criterion 1 — evidence: src/core/sanitizer.ts redactBearerTokens now uses /Bearer(?:\s+token)?:?\s+[A-Za-z0-9._~+/-]{20,}=*/gi → RFC 6750 b64token alphabet (2026-12-01)
- [2026-12-01] criterion 2 — evidence: pnpm vitest run src/core/sanitizer.test.ts → test 'redacts a whole base64 token with + / and = padding' asserts exact output 'Authorization: Bearer [REDACTED_TOKEN]'; failed before fix (tail '+yz/0123456789==' leaked), passes after (2026-12-01)
- [2026-12-01] criterion 3 — evidence: 3 new tests in src/core/sanitizer.test.ts (base64 + / == padding, + right after 20 chars, ~ token); 3 failed before fix, 171/171 pass after (2026-12-01)
- [2026-12-01] criterion 4 — evidence: pnpm check → exit 0; pnpm test → 503 passed (26 files); pnpm build → success, on Node 22.22.3 (2026-12-01)
- [2026-12-01] Completed