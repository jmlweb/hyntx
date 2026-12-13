---
id: LRN-018
title: Redacting several secret flags in one tool command
status: active
tags: [sanitizer, security, regex]
task: TSK-025
created: 2026-12-13
---

A tool that takes several secret flags in one command (ssh-keygen -p -P old -N new) cannot use the one-match-per-tool-name pattern from LRN-013: with the g flag the regex resumes after the first value and the tool name is not there again, so the second flag leaks. Match the whole command span first (quote-aware, up to | ; & or newline), then replace every flag inside it with a callback. Put quoted strings as the first alternative of the inner regex so a flag inside a quoted comment (-C "a -N b") is skipped. Also: pnpm install skips devDependencies when NODE_ENV=production is set in the shell, and Node 25 fails tsup's engines check; use NODE_ENV=development with Node 24 from ~/.nvm.
