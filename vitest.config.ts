import baseConfig from '@jmlweb/vitest-config';
import { defineConfig } from 'vitest/config';

// Drop the base config's fixed reporter so that Vitest picks one: a short one
// under an AI coding agent, the default one otherwise
const { reporters: _reporters, ...baseTest } = baseConfig.test ?? {};

export default defineConfig({
  test: {
    ...baseTest,
    include: ['src/**/*.test.ts'],
    exclude: ['node_modules/', 'dist/'],
    testTimeout: 30000,
    typecheck: {
      enabled: false,
    },
    coverage: {
      ...baseTest.coverage,
      thresholds: undefined,
      reporter: ['text', 'html', 'lcov'],
      exclude: ['node_modules/', 'dist/', '**/*.config.*', '**/*.test.ts'],
    },
    passWithNoTests: true,
  },
});
