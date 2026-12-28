import baseConfig from '@jmlweb/oxfmt-config-base';
import { defineConfig } from 'oxfmt';

export default defineConfig({
  ...baseConfig,
  ignorePatterns: [
    'dist/',
    'pnpm-lock.yaml',
    // Flowstate backlog (CLI-generated)
    '.backlog/',
  ],
});
