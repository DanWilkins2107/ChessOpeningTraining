import { expect, it } from 'vitest';
import { repoSqlFiles, rlsProblems } from './rlsGate';

it('enables row level security in the same file as every create table', () => {
  const files = repoSqlFiles();

  expect(files.length).toBeGreaterThan(0);
  expect(rlsProblems(files)).toEqual([]);
});
