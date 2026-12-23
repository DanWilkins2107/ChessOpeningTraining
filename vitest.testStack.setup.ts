import { execSync } from 'node:child_process';
import type { TestProject } from 'vitest/node';

// Vitest runs this only for projects with tests in the run, so other tests don't need the test stack up.
export default function setup(project: TestProject) {
  const testStack = JSON.parse(
    execSync('npm run -s db:test -- status -o json', { encoding: 'utf8' }),
  );
  Object.assign(project.config.env, {
    VITE_SUPABASE_URL: testStack.API_URL,
    VITE_SUPABASE_ANON_KEY: testStack.ANON_KEY,
    SUPABASE_DB_URL: testStack.DB_URL,
    SUPABASE_URL: testStack.API_URL,
    SUPABASE_ANON_KEY: testStack.ANON_KEY,
    SUPABASE_SERVICE_ROLE_KEY: testStack.SERVICE_ROLE_KEY,
    MAILPIT_URL: testStack.MAILPIT_URL,
    SUPABASE_JWT_SECRET: testStack.JWT_SECRET,
  });
}
