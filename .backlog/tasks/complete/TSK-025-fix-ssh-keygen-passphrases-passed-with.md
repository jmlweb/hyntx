---
id: TSK-025
title: Fix: ssh-keygen passphrases passed with -N or -P are not redacted
status: complete
priority: P2
tags: []
created: 2026-12-07
source: report/RPT-025
depends-on: []
started: 2026-12-13
completed: 2026-12-13
---

# Fix: ssh-keygen passphrases passed with -N or -P are not redacted

## Description

`redactCommandLineSecrets` has no ssh-keygen rule. See RPT-025 for the observed output.

Approach: add a tool-anchored rule in `redactCommandLineSecrets` (src/core/sanitizer.ts:212) following the pattern from LRN-013: `(?<![\w.-])ssh-keygen\b[^|;&\n]*?\s-[NP](?:\s+)` then a shell argument. Tests assert exact output strings.

## Acceptance Criteria

- [x] sanitize("ssh-keygen -p -P oldpass -N newpass -f k").text equals "ssh-keygen -p -P [REDACTED_SECRET] -N [REDACTED_SECRET] -f k"
- [x] Quoted passphrases with spaces (-N 'two words') are redacted with the quotes kept or removed consistently with other command-line rules
- [x] Empty passphrases (-N "") and variable references (-N "$PASS") stay unchanged
- [x] The rule is anchored on the ssh-keygen tool name so unrelated -N/-P flags are untouched
- [x] pnpm check && pnpm test && pnpm build pass

## Notes

## Learnings

- LRN-018: Redacting several secret flags in one tool command
## Progress Log

- [2026-12-07] Created
- [2026-12-13] Started
- [2026-12-13] criterion 1 — evidence: pnpm vitest run src/core/sanitizer.test.ts -t ssh-keygen → 'redacts the old and the new passphrase from the report' passes with exact toBe (2026-12-13)
- [2026-12-13] criterion 2 — evidence: pnpm vitest run src/core/sanitizer.test.ts -t ssh-keygen → -N 'two words' and -N "two words" become '[REDACTED_SECRET]'/"[REDACTED_SECRET]", quotes kept like zip/mongo/aws rules (2026-12-13)
- [2026-12-13] criterion 3 — evidence: pnpm vitest run src/core/sanitizer.test.ts -t ssh-keygen → -N "", -N '', -N "$PASS", -N $PASS, -P "${OLD}" left unchanged (2026-12-13)
- [2026-12-13] criterion 4 — evidence: pnpm vitest run src/core/sanitizer.test.ts -t ssh-keygen → 'ls -N notes', 'ssh-agent -P allowed && ls -N x', 'ssh-keygen ...; ls -N x', 'my-ssh-keygen -N notsecret' unchanged (2026-12-13)
- [2026-12-13] criterion 5 — evidence: pnpm check && pnpm test && pnpm build → typecheck/lint/prettier clean, 602/602 tests pass, build success (Node 24) (2026-12-13)
- [2026-12-13] Completed