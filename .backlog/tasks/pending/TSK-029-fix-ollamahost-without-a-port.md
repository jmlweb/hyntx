---
id: TSK-029
title: Fix: OLLAMA_HOST without a port resolves to port 80, so the Ollama-documented OLLAMA_HOST=0.0.0.0 breaks --engine ollama
status: pending
priority: P3
tags: []
created: 2026-12-13
source: report/RPT-029
depends-on: []
---

# Fix: OLLAMA_HOST without a port resolves to port 80, so the Ollama-documented OLLAMA_HOST=0.0.0.0 breaks --engine ollama

## Description

resolveOllamaHost (src/engines/ollama.ts:29-36) must default the port to 11434 when OLLAMA_HOST has neither scheme nor port, matching how Ollama reads the same variable. See RPT-029 for the reproduction.

## Acceptance Criteria

- [ ] resolveOllamaHost adds :11434 to a value with no scheme and no port (0.0.0.0, localhost, gpu-box)
- [ ] An explicit http:// or https:// value without a port keeps its scheme default, as in Ollama
- [ ] Values with an explicit port are unchanged
- [ ] Tests in src/engines/ollama.test.ts cover each case
- [ ] pnpm check, pnpm test and pnpm build pass

## Notes

## Learnings

## Progress Log

- [2026-12-13] Created