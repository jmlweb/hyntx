---
id: LRN-022
title: The Bearer rule leaks what follows an inner = so tokens with a =checksum need a rule before it
status: active
tags: [sanitizer, security, regex]
task: TSK-023
created: 2026-12-31
---

`redactBearerTokens` runs before `redactProviderTokens` and accepts `=` only as trailing padding. A token with `=` in the middle, such as an Atlassian API token (`ATATT...=A1B2C3D4`), became `Bearer [REDACTED_TOKEN]A1B2C3D4`: the checksum survived, and a rule in `redactProviderTokens` came too late to catch it.

`redactAtlassianTokens` is therefore its own step before the Bearer rule. When adding a token format with characters outside `[A-Za-z0-9._~+/-]`, test it after `Bearer ` with an exact expected string.
