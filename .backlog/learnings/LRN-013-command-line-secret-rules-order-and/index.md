---
id: LRN-013
title: Command-line secret rules: order and tool anchoring
status: active
tags: [sanitizer, security, regex]
task: TSK-021
created: 2026-12-04
---

In redactCommandLineSecrets the generic long-flag rule (--?pass|password|...) runs before the tool rules, so 'openssl enc -pass pass:x' becomes '-pass [REDACTED_SECRET]' and the dedicated pass: rule only fires for -passin/-passout. Tool rules that match 'tool\s...\s-P' fail when the flag directly follows the tool name: use 'tool\b[^|;&\n]*?\s-P' as the docker/redis rules do. Guard tool names with (?<![\w.-]) so 'out.zip -P' or 'gzip' does not trigger the zip rule.
