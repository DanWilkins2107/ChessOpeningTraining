import { expect, it } from 'vitest';
import { migrationNumberProblems, repoMigrations } from './migrationNumberGate';

it.each(['supabase/migrations', 'marketing/supabase/migrations'])(
  'numbers %s 0001 upwards with no gaps or repeats',
  (folder) => {
    const migrations = repoMigrations(folder);

    expect(migrations.length).toBeGreaterThan(0);
    expect(migrationNumberProblems(migrations)).toEqual([]);
  },
);
