import './meta/testLog/testLog.js';
import { defineConfig } from 'vitest/config';

// Separate from vitest.config.ts, which reads the test stack's status as it
// loads, so npm run test:meta works with Docker stopped.
export default defineConfig({
  test: {
    name: 'meta',
    // Some gates scan the whole repo, which takes over 5s on a busy machine.
    testTimeout: 60_000,
    include: ['{meta,web/meta,supabase/meta}/**/*.test.ts'],
  },
});
