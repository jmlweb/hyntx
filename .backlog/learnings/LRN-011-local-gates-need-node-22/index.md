---
id: LRN-011
title: Local gates need Node 22 and NODE_ENV unset: tsup rejects Node 25, NODE_ENV=production skips devDeps
status: active
tags: [tooling, testing, sanitizer]
task: TSK-012
created: 2026-12-01
---

On the hustle host the default node is v25.8.0 and NODE_ENV=production is exported. `pnpm install` then skips devDependencies (vitest, husky missing: "husky: not found") and tsup's engines field (^22.18 || ^24.11 || >=26) rejects Node 25.

Fix for local runs: `export PATH=$HOME/.nvm/versions/node/v22.22.3/bin:$PATH NODE_ENV=development` before `pnpm install --frozen-lockfile`, matching .nvmrc (22).

Also for Bearer redaction: the token class must be the RFC 6750 b64token alphabet `[A-Za-z0-9._~+/-]+=*`; a narrower class leaves the base64 tail after the first `+`, `/`, `=` or `~` in the Report. Tests should assert the exact output string, not just `toContain('[REDACTED_TOKEN]')`, or a partial redaction still passes.
