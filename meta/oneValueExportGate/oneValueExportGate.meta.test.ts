import { expect, it } from 'vitest';
import {
  problemsIn,
  trackedTypeScript,
} from '../shared/trackedTypeScript/trackedTypeScript';
import { oneValueExportProblems } from './oneValueExportGate';

const files = trackedTypeScript();
const problems = problemsIn(files, oneValueExportProblems);

it('every file exports at most one value', () => {
  expect(files.length).toBeGreaterThan(0);
  expect(problems).toEqual([]);
});
