import { defineConfig } from 'vitest/config';

// Separate from vitest.config.ts, which reads the test stack's status as it
// loads, so npm run test:meta works with Docker stopped.
export default defineConfig({
  test: {
    name: 'meta',
    include: ['{meta,web/meta,supabase/meta}/**/*.test.ts'],
  },
});
