import './meta/testLog/testLog.js';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    name: 'meta',
    testTimeout: 60_000,
    include: ['{meta,web/meta,supabase/meta}/**/*.test.ts'],
  },
});
