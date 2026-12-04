---
id: LRN-012
title: Local install needs NODE_ENV=development and Node 24
status: active
tags: [tooling, node, pnpm]
task: TSK-021
created: 2026-12-04
---

The clone environment sets NODE_ENV=production, so a plain 'pnpm install' skips devDependencies and the husky prepare script fails. The default node (25.8) is also rejected by tsup's engines field (^22.18 || ^24.11 || >=26). Working setup: export PATH=~/.nvm/versions/node/v24.22.0/bin:$PATH and run NODE_ENV=development pnpm install. Keep that PATH in the same shell as git commit so the lint-staged hook runs.
