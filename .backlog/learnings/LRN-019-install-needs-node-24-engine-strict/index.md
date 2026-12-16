---
id: LRN-019
title: Install needs Node 24 (engine-strict vs tsup) and inline comments reflow the sanitizer replace chain
status: active
tags: [tooling, sanitizer, node]
task: TSK-013
created: 2026-12-16
---

pnpm install fails under Node 25 because .npmrc sets engine-strict=true and tsup 9 requires ^22.18 || ^24.11 || >=26; no node_modules/.bin is created and vitest is 'not found'. Prepend ~/.nvm/versions/node/v24.22.0/bin to PATH and install with NODE_ENV=development.

Also: an inline // comment inside the redactProviderTokens .replace() chain makes prettier wrap the whole chain in parentheses and reindent every line; put explanations in the JSDoc to keep diffs small.
