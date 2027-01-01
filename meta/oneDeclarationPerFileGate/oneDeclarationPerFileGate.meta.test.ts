import { expect, it } from 'vitest';
import {
  oneDeclarationProblems,
  staleExcludes,
  trackedSources,
} from './oneDeclarationPerFileGate';
import { EXCLUDED_FILES } from './oneDeclarationPerFileGate.constants';

const sources = trackedSources();

it('every file declares at most one function or constant', () => {
  expect(Object.keys(sources).length).toBeGreaterThan(0);
  expect(oneDeclarationProblems(sources, EXCLUDED_FILES)).toEqual([]);
});

it('excludes only files that still break the rule', () => {
  expect(staleExcludes(sources, EXCLUDED_FILES)).toEqual([]);
});
