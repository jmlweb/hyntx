---
id: TSK-025
title: Fix: ssh-keygen passphrases passed with -N or -P are not redacted
status: pending
priority: P2
tags: []
created: 2026-12-07
source: report/RPT-025
depends-on: []
---

# Fix: ssh-keygen passphrases passed with -N or -P are not redacted

## Description

`redactCommandLineSecrets` has no ssh-keygen rule. See RPT-025 for the observed output.

Approach: add a tool-anchored rule in `redactCommandLineSecrets` (src/core/sanitizer.ts:212) following the pattern from LRN-013: `(?<![\w.-])ssh-keygen\b[^|;&\n]*?\s-[NP](?:\s+)` then a shell argument. Tests assert exact output strings.

## Acceptance Criteria

- [ ] sanitize("ssh-keygen -p -P oldpass -N newpass -f k").text equals "ssh-keygen -p -P [REDACTED_SECRET] -N [REDACTED_SECRET] -f k"
- [ ] Quoted passphrases with spaces (-N 'two words') are redacted with the quotes kept or removed consistently with other command-line rules
- [ ] Empty passphrases (-N "") and variable references (-N "$PASS") stay unchanged
- [ ] The rule is anchored on the ssh-keygen tool name so unrelated -N/-P flags are untouched
- [ ] pnpm check && pnpm test && pnpm build pass

## Notes

## Learnings

## Progress Log

- [2026-12-07] Created