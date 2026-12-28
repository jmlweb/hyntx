import nodeConfig from '@jmlweb/oxlint-config-node';
import { defineConfig } from 'oxlint';

export default defineConfig({
  extends: [nodeConfig],
  options: {
    typeAware: true,
  },
  // typescript-eslint's presets enable these; the shared Oxlint config does not
  rules: {
    'eslint/no-var': 'error',
    'eslint/prefer-const': 'error',
    'eslint/prefer-rest-params': 'error',
    'eslint/prefer-spread': 'error',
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
