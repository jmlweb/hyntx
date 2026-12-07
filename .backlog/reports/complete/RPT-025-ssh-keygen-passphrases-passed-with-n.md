---
id: RPT-025
title: ssh-keygen passphrases passed with -N or -P are not redacted
type: security
severity: high
status: triaged
created: 2026-12-07
triaged: 2026-12-07
task-id: TSK-025
---

## Observed

`sanitize()` (src/core/sanitizer.ts:877) leaves SSH key passphrases given on the `ssh-keygen` command line untouched:

```
"ssh-keygen -t ed25519 -N hunter2 -f k"          => "ssh-keygen -t ed25519 -N hunter2 -f k"
"ssh-keygen -t ed25519 -N 'two words' -f k"      => "ssh-keygen -t ed25519 -N 'two words' -f k"
"ssh-keygen -p -P oldpass -N newpass -f k"       => "ssh-keygen -p -P oldpass -N newpass -f k"
```

`-N` is the new passphrase and `-P` the old one; both are secrets. Claude Code runs `ssh-keygen -N ...` non-interactively, so these commands do appear in session logs and reach friction episodes in the `Report`, which the default engine sends to Anthropic.

## Why

`redactCommandLineSecrets` (src/core/sanitizer.ts:212-230 and below) has tool-anchored rules for mysql `-p`, docker login/sshpass `-p`, redis-cli `-a`, openssl, zip/7z and htpasswd, but none for ssh-keygen. The generic long-flag rule (src/core/sanitizer.ts:215) only matches named flags such as `--passphrase`, not `-N`/`-P`.

## Reproduction

```ts
import { sanitize } from './src/core/sanitizer.js';
sanitize('ssh-keygen -p -P oldpass -N newpass -f k').text;
// unchanged
```

## Expected

`ssh-keygen -p -P [REDACTED_SECRET] -N [REDACTED_SECRET] -f k`. An empty passphrase (`-N ""`) and a variable reference (`-N "$PASS"`) may stay as they are. Anchor the rule on the tool name as LRN-013 describes (`(?<![\w.-])ssh-keygen\b[^|;&\n]*?\s-[NP]`).
