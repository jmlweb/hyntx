---
id: LRN-017
title: Space-separated secret names need a minimum value length to avoid prose
status: active
tags: [sanitizer, security]
task: TSK-024
created: 2026-12-10
---

Rules that redact the argument after a bare name (no = or :), like `aws configure set aws_secret_access_key X`, would also eat the next word in prose ("the aws_secret_access_key is ..."). AWS_CLI_SECRET requires unquoted values of 16+ chars (real values are 40+ base64), allows `profile.dev.` prefixes via a (?<![\w-]) lookbehind (dot allowed), and skips $VAR/${VAR} and following flags.
