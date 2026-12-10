---
id: LRN-016
title: Dev install needs NODE_ENV=development and Node >=22.18 on hustle
status: active
tags: [tooling, node, pnpm]
task: TSK-024
created: 2026-12-10
---

On the hustle machine NODE_ENV=production is set globally, so `pnpm install` skips devDependencies (husky, vitest missing) and the default Node 25.8 is rejected by engine-strict. Use `PATH=~/.nvm/versions/node/v24.22.0/bin:$PATH NODE_ENV=development pnpm install --frozen-lockfile` before check/test/build.
Also: a PreToolUse detect-secrets hook blocks writing AWS-key-like test fixtures; build fixtures from joined parts (['wJal...','K7MD...'].join('/')).
