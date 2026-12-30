import '../meta/testLog/testLog.js';
import { configDefaults, defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import { appIcons } from './src/elements/appIcons/appIcons.ts';
import { csp } from './src/elements/csp/csp.ts';

export default defineConfig({
  // Explicit so setupFiles and .env.test still resolve against web/ when this
  // config is loaded from the repo root, as Stryker does.
  root: new URL('.', import.meta.url).pathname,
  plugins: [react(), csp(), appIcons()],
  // Stops small assets becoming data: URIs, which the CSP blocks.
  build: { assetsInlineLimit: 0 },
  test: {
    environment: 'jsdom',
    // Testing Library only registers its auto-cleanup when a global afterEach
    // exists. Without it, renders stay mounted past the test and their async
    // callbacks land after jsdom teardown.
    globals: true,
    setupFiles: ['./tests/setup.ts'],
    // The integration project in vitest.config.ts runs the integration tests
    // against the test stack. Test data builders hold no tests, so Vitest
    // would fail them. vitest.meta.config.ts runs the meta gates.
    exclude: [
      ...configDefaults.exclude,
      'meta/**',
      '**/*.integration.test.{ts,tsx}',
      '**/*.builder.test.ts',
    ],
  },
});
