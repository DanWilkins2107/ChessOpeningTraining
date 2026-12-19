import { execSync } from 'node:child_process';
import { inspect } from 'node:util';
import { configDefaults, defineConfig } from 'vitest/config';
import web from './web/vite.config.ts';

const testStack = JSON.parse(
  execSync('npm run -s db:test -- status -o json', { encoding: 'utf8' }),
);

export default defineConfig({
  test: {
    // Vitest hands unhandled errors over as null-prototype objects, which Stryker's String(error) throws on, hiding the real error.
    onUnhandledError: (error) => {
      Object.defineProperty(error, 'toString', { value: () => inspect(error) });
    },
    projects: [
      './web/vite.config.ts',
      {
        ...web,
        test: {
          ...web.test,
          name: 'integration',
          include: ['src/**/*.integration.test.{ts,tsx}'],
          exclude: configDefaults.exclude,
          env: {
            VITE_SUPABASE_URL: testStack.API_URL,
            VITE_SUPABASE_ANON_KEY: testStack.ANON_KEY,
            SUPABASE_SERVICE_ROLE_KEY: testStack.SERVICE_ROLE_KEY,
          },
        },
      },
      { test: { root: './meta' } },
      {
        test: {
          name: 'supabase',
          root: './supabase',
          // Edge functions import npm packages as npm:<name>@<version>, which Deno resolves.
          alias: [{ find: /^npm:(@?[^@]+)@.+$/, replacement: '$1' }],
          env: {
            SUPABASE_DB_URL: testStack.DB_URL,
            SUPABASE_URL: testStack.API_URL,
            SUPABASE_ANON_KEY: testStack.ANON_KEY,
            SUPABASE_SERVICE_ROLE_KEY: testStack.SERVICE_ROLE_KEY,
            MAILPIT_URL: testStack.MAILPIT_URL,
            SUPABASE_JWT_SECRET: testStack.JWT_SECRET,
          },
        },
      },
    ],
    coverage: {
      provider: 'istanbul',
      reporter: ['text', 'json'],
      // Everything counts unless listed below. Without an include, Vitest only reports files a test happened to load.
      include: ['**/*.{ts,tsx}'],
      exclude: [
        '**/*.test.{ts,tsx}',
        '**/tests-shared/**',
        // Not ours, or copies of the repo: the include glob matches dot folders too.
        '**/node_modules/**',
        '**/dist/**',
        '.stryker-tmp/**',
        '.claude/**',
        // Tooling config and test setup.
        '**/*.config.ts',
        'web/tests/**',
        // CLI script, run by npm run email:build.
        'supabase/emailTemplates/buildEmailTemplates.ts',
        // Edge function wiring: index.ts and env.ts need Deno, and signedInUserId is only called from index.ts.
        'supabase/functions/train-moves/index.ts',
        'supabase/functions/train-moves/env.ts',
        'supabase/functions/train-moves/signedInUserId.ts',
      ],
      thresholds: {
        statements: 100,
        branches: 100,
        functions: 100,
        lines: 100,
      },
    },
  },
});
