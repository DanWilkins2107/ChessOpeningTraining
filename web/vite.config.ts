import '../meta/testLog/testLog.js';
import { configDefaults, defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import { csp } from './src/elements/csp/csp.ts';

export default defineConfig({
  root: new URL('.', import.meta.url).pathname,
  plugins: [react(), csp()],
  build: { assetsInlineLimit: 0 },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./tests/setup.ts'],
    exclude: [
      ...configDefaults.exclude,
      'meta/**',
      '**/*.integration.test.{ts,tsx}',
      '**/*.builder.test.ts',
    ],
  },
});
