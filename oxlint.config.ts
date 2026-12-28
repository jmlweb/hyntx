import nodeConfig from '@jmlweb/oxlint-config-node';
import { defineConfig } from 'oxlint';

export default defineConfig({
  extends: [nodeConfig],
  options: {
    typeAware: true,
  },
  overrides: [
    {
      // Standalone scripts that report their result through the exit code
      files: ['scripts/**', 'skills/**/scripts/**'],
      rules: {
        'n/no-process-exit': 'off',
      },
    },
    {
      // Run directly by the plugin skill, so it is not a package.json `bin`
      files: ['skills/hyntx/scripts/run-analyzer.mjs'],
      rules: {
        'n/hashbang': 'off',
      },
    },
  ],
});
