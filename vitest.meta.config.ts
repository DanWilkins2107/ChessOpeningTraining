import './meta/testLog/testLog.js';
import { defineConfig } from 'vitest/config';

// Its own file so npm run test:meta can run the gates alone. vitest.config.ts includes it as a project.
export default defineConfig({
  test: {
    name: 'meta',
    // Some gates scan the whole repo, which takes over 5s on a busy machine.
    testTimeout: 60_000,
    include: ['{meta,web/meta,supabase/meta}/**/*.test.ts'],
  },
});
