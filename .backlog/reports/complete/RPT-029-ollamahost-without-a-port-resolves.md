---
id: RPT-029
title: OLLAMA_HOST without a port resolves to port 80, so the Ollama-documented OLLAMA_HOST=0.0.0.0 breaks --engine ollama
type: bug
severity: medium
status: triaged
created: 2026-12-13
triaged: 2026-12-13
task-id: TSK-029
---

## Summary

`resolveOllamaHost` (src/engines/ollama.ts:29-36) prefixes `http://` to a value without a scheme but never adds a port. A host-only value such as `0.0.0.0`, `localhost` or `gpu-box` becomes `http://localhost` / `http://gpu-box`, and `fetch` then connects to port 80. Ollama itself reads the same variable with port 11434 as the default when no scheme is given; `OLLAMA_HOST=0.0.0.0 ollama serve` is Ollama's documented way to expose the server, and the `ollama` client keeps working with it. With that common setting, `--engine ollama` in hyntx fails with "Ollama is not reachable at http://localhost" (src/engines/ollama.ts:83) and the report degrades to a note, although Ollama is running.

docs/CLI.md:41 and docs/CLI.md:84 say hyntx talks to the Ollama server at `OLLAMA_HOST`, so this is documented behaviour that does not hold.

The existing test (src/engines/ollama.test.ts:28) only covers `0.0.0.0:11434`, which carries an explicit port.

## Reproduction

Same expressions as `resolveOllamaHost`, then the port `fetch` would use:

```
"0.0.0.0"       -> http://localhost       port (default 80)
"localhost"     -> http://localhost       port (default 80)
"gpu-box"       -> http://gpu-box         port (default 80)
"0.0.0.0:11434" -> http://localhost:11434 port 11434
```

## Expected

A value without a scheme and without a port gets `:11434`, matching Ollama. An explicit `http://host` or `https://host` keeps its scheme default (80/443), as in Ollama. Add cases to the `resolveOllamaHost` tests in src/engines/ollama.test.ts. The disclosure (src/engines/disclosure.ts:35) uses the same function, so it stays consistent.
