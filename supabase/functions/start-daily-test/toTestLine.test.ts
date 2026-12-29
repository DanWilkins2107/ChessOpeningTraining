import { expect, it } from 'vitest';
import type { Exercise } from '../../../web/src/shared/Exercise/Exercise';
import { Side } from '../../../web/src/shared/Side/Side';
import { move } from '../../../web/src/tests-shared/moveNode';
import { START_FEN } from '../../../web/src/tests-shared/startPosition';
import { toTestLine } from './toTestLine';

// 1. e4 e5 (1... c5 2. Nf3) 2. Nf3 (2. Nc3) Nc6 3. Bb5
const white = [
  move(
    'e4',
    move('e5', move('Nf3', move('Nc6', move('Bb5'))), move('Nc3')),
    move('c5', move('Nf3')),
  ),
];
const combinedTrees = [{ startFen: START_FEN, white, black: [] }];

const exercise = (type: Exercise['type'], path: string[]): Exercise => ({
  type,
  side: Side.White,
  startFen: START_FEN,
  path,
});

const MAIN_LINE = ['e4', 'e5', 'Nf3', 'Nc6', 'Bb5'];

it.each([
  // 2. Nf3 has an alternative, so it isn't asked.
  ['line', [0, 4]],
  // 1... e5 has an alternative, so it isn't asked.
  ['otherColour', [3]],
] as const)(
  'stores which moves of a %s are asked',
  (type, askedMoveIndexes) => {
    expect(toTestLine(combinedTrees, exercise(type, MAIN_LINE))).toEqual({
      ...exercise(type, MAIN_LINE),
      askedMoveIndexes,
    });
  },
);

it.each([
  ['split', ['e4'], ['e5', 'c5']],
  ['ownSplit', ['e4', 'e5'], ['Nf3', 'Nc3']],
] as const)('stores every reply at a %s', (type, path, replies) => {
  expect(toTestLine(combinedTrees, exercise(type, [...path]))).toEqual({
    ...exercise(type, [...path]),
    replies,
  });
});

it('leaves out the training status', () => {
  // Given an exercise with its training status
  const tracked = { ...exercise('line', MAIN_LINE), status: 'active' };

  // When it becomes a test line
  const line = toTestLine(combinedTrees, tracked);

  // Then the status is left out
  expect(line).not.toHaveProperty('status');
});
