import { expect, it } from 'vitest';
import {
  excludeProblems,
  moduleSources,
  placementProblems,
} from './lowestCommonFolderGate';
import type { TemporaryExclude } from './lowestCommonFolderGate';

const ROOT_EXCEPTIONS = [
  'src/env.ts',
  'src/main.tsx',
  'src/supabase.ts',
  'src/theme.css',
  'src/z.ts',
];

const TEMPORARY_EXCLUDES: TemporaryExclude[] = [
  {
    path: 'src/elements/Board',
    expiry: '2027-01-29',
    reason:
      'The move tree page is its only consumer until Training and Daily test (604a0091) reuse it.',
  },
  {
    path: 'src/elements/playMove',
    expiry: '2027-01-29',
    reason:
      'The training session is its only consumer until the daily test plays by the same rules.',
  },
  {
    path: 'src/elements/showMove',
    expiry: '2027-01-29',
    reason:
      'The training session is its only consumer until the daily test plays by the same rules.',
  },
  {
    path: 'src/shared/currentQuestion',
    expiry: '2027-01-29',
    reason:
      'The training session is its only consumer until the daily test plays by the same rules.',
  },
  {
    path: 'src/elements/combineMoveTrees',
    expiry: '2027-01-29',
    reason:
      'The training session is its only consumer until the daily test picks its lines from the same exercises.',
  },
  {
    path: 'src/elements/pickExercise',
    expiry: '2027-01-29',
    reason:
      'The training session is its only consumer until the daily test picks its lines from the same exercises.',
  },
  {
    path: 'src/elements/useExercises',
    expiry: '2027-01-29',
    reason:
      'The training session is its only consumer until the daily test picks its lines from the same exercises.',
  },
];

const sources = moduleSources();

it('every module sits at the lowest common folder of its consumers', () => {
  expect(Object.keys(sources).length).toBeGreaterThan(0);
  expect(
    placementProblems(sources, [
      ...ROOT_EXCEPTIONS,
      ...TEMPORARY_EXCLUDES.map((exclude) => exclude.path),
    ]),
  ).toEqual([]);
});

it('every exclude is live, well-formed and still needed', () => {
  expect(excludeProblems(sources, ROOT_EXCEPTIONS, TEMPORARY_EXCLUDES)).toEqual(
    [],
  );
});
