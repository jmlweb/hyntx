import { createTsdownCliConfig } from '@jmlweb/tsdown-config-base';

export default createTsdownCliConfig({
  entry: {
    index: 'src/index.ts',
    cli: 'src/cli.ts',
  },
  target: 'node22',
  shebang: 'cli',
  deps: { neverBundle: ['chalk', 'ora'] },
  sourcemap: process.env.SOURCE_MAP === 'true',
});
