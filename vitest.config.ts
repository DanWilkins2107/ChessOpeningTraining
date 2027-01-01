import './meta/testLog/testLog.js';
import { inspect } from 'node:util';
import { configDefaults, defineConfig } from 'vitest/config';
import web from './web/vite.config.ts';

const INTEGRATION_TESTS = '**/*.integration.test.{ts,tsx}';
const TEST_STACK_SETUP = '../vitest.testStack.setup.ts';
const NODE_TESTS = 'src/**/*.test.ts';
const OWN_PROCESS_TESTS = [
  '**/CrashPage.test.tsx',
  '**/ConflictActions.test.tsx',
  '**/DailyTestLoadError.test.tsx',
];
const webExclude = web.test?.exclude ?? [];

const supabase = {
  root: './supabase',
  alias: [{ find: /^npm:(@?[^@]+)@.+$/, replacement: '$1' }],
};

export default defineConfig({
  test: {
    maxWorkers: process.env.CI ? undefined : 2,
    onUnhandledError: (error) => {
      Object.defineProperty(error, 'toString', { value: () => inspect(error) });
    },
    projects: [
      {
        ...web,
        test: {
          ...web.test,
          name: 'web-shared-jsdom',
          pool: 'vmThreads',
          exclude: [...webExclude, NODE_TESTS, ...OWN_PROCESS_TESTS],
        },
      },
      {
        ...web,
        test: {
          ...web.test,
          name: 'web-own-process',
          include: OWN_PROCESS_TESTS,
        },
      },
      {
        ...web,
        test: {
          ...web.test,
          name: 'web-node',
          environment: 'node',
          setupFiles: [],
          include: [NODE_TESTS],
        },
      },
      {
        ...web,
        test: {
          ...web.test,
          name: 'integration',
          include: ['src/**/*.integration.test.{ts,tsx}'],
          exclude: configDefaults.exclude,
          globalSetup: TEST_STACK_SETUP,
        },
      },
      './vitest.meta.config.ts',
      {
        test: {
          ...supabase,
          name: 'supabase',
          include: [INTEGRATION_TESTS],
          globalSetup: TEST_STACK_SETUP,
        },
      },
      {
        test: {
          ...supabase,
          name: 'supabase-unit',
          exclude: [...configDefaults.exclude, 'meta/**', INTEGRATION_TESTS],
        },
      },
    ],
    coverage: {
      provider: 'istanbul',
      reporter: ['text', 'json'],
      include: ['**/*.{ts,tsx}'],
      exclude: [
        '**/*.test.{ts,tsx}',
        '**/tests-shared/**',
        '**/node_modules/**',
        '**/dist/**',
        '.stryker-tmp/**',
        '.claude/**',
        '**/*.config.ts',
        'vitest.testStack.setup.ts',
        'web/tests/**',
        'supabase/emailTemplates/buildEmailTemplates.ts',
        'supabase/database.types.ts',
        'supabase/functions/_shared/**',
        'supabase/functions/train-moves/**',
        'supabase/functions/start-daily-test/index.ts',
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
