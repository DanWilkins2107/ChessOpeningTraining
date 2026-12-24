import { expect, it } from 'vitest';
import { accessedByProblems, repoSchemas } from './accessedByGate';

it('every table lists exactly the functions that access it', () => {
  const schemas = repoSchemas();

  expect(Object.keys(schemas).length).toBeGreaterThan(0);
  expect(accessedByProblems(schemas)).toEqual([]);
});
