import { expect, it } from 'vitest';
import { levelWeight } from './levelWeight';
import { buildExercise } from '../../../../shared/Exercise/Exercise.builder.test';
import { move, rated } from '../../../../tests-shared/moveNode';
import {
  START_FEN,
  BLACK_FIRST_FEN,
} from '../../../../tests-shared/startPosition';

it.each([
  [0, 4],
  [1, 2],
  [2, 1],
  [3, 0.5],
  [4, 0.5],
  [5, 0.5],
])('weighs a line at level %i by %f', (level, weight) => {
  // Given a white line whose own moves are both at that level
  const trees = {
    startFen: START_FEN,
    white: [rated(level, 'e4', move('e5', rated(level, 'Nf3')))],
    black: [],
  };

  // When the line is weighed
  const result = levelWeight(
    [trees],
    buildExercise({ type: 'line', path: ['e4', 'e5', 'Nf3'] }),
  );

  // Then it gets that level's weight
  expect(result).toBe(weight);
});

it('weighs a line by its lowest own move', () => {
  // Given a white line with 1.e4 at 3 and 2.Nf3 at 1, and 1...e5 at 0
  const trees = {
    startFen: START_FEN,
    white: [rated(3, 'e4', rated(0, 'e5', rated(1, 'Nf3')))],
    black: [],
  };

  // When the line is weighed
  const result = levelWeight(
    [trees],
    buildExercise({ type: 'line', path: ['e4', 'e5', 'Nf3'] }),
  );

  // Then 2.Nf3 sets it, not the opponent's 1...e5
  expect(result).toBe(2);
});

it.each([
  [0, 2],
  [1, 1],
  [2, 1],
])('weighs a split by its lowest reply at %i as %f', (lowest, weight) => {
  // Given 1.e4 met by 1...e5 at 1 and 1...c5 at that level
  const trees = {
    startFen: START_FEN,
    white: [rated(5, 'e4', rated(1, 'e5'), rated(lowest, 'c5'))],
    black: [],
  };

  // When the split after 1.e4 is weighed
  const result = levelWeight(
    [trees],
    buildExercise({ type: 'split', path: ['e4'] }),
  );

  // Then it gets that level's split weight
  expect(result).toBe(weight);
});

it.each([
  [0, 2],
  [1, 1],
  [2, 1],
])(
  'weighs an own split by its lowest own move at %i as %f',
  (lowest, weight) => {
    // Given 1.e4 1...e5 answered by 2.Nf3 at 1 and 2.Bc4 at that level
    const trees = {
      startFen: START_FEN,
      white: [
        rated(5, 'e4', rated(5, 'e5', rated(1, 'Nf3'), rated(lowest, 'Bc4'))),
      ],
      black: [],
    };

    // When the own split after 1...e5 is weighed
    const result = levelWeight(
      [trees],
      buildExercise({ type: 'ownSplit', path: ['e4', 'e5'] }),
    );

    // Then it gets that level's own-split weight
    expect(result).toBe(weight);
  },
);

it('weighs an own split on the first move by those first moves', () => {
  // Given white plays 1.e4 at 3 and 1.d4 at 0
  const trees = {
    startFen: START_FEN,
    white: [rated(3, 'e4'), rated(0, 'd4')],
    black: [],
  };

  // When the own split before white's first move is weighed
  const result = levelWeight([trees], buildExercise({ type: 'ownSplit' }));

  // Then 1.d4 sets it
  expect(result).toBe(2);
});

it.each([
  [0, 2],
  [1, 1],
  [2, 1],
])(
  "weighs an other-colour line by the opponent's forced move at %i as %f",
  (level, weight) => {
    // Given 1.e4 always met by 1...e5 at that level
    const trees = {
      startFen: START_FEN,
      white: [rated(5, 'e4', rated(level, 'e5', rated(5, 'Nf3')))],
      black: [],
    };

    // When the other-colour line is weighed
    const result = levelWeight(
      [trees],
      buildExercise({ type: 'otherColour', path: ['e4', 'e5', 'Nf3'] }),
    );

    // Then it gets that level's other-colour weight
    expect(result).toBe(weight);
  },
);

it('weighs an exercise from the trees with its start', () => {
  // Given black's 1... e5 at 0 in white's tree from the normal start, and at 1
  // with 2. Nf3 at 2 from after 1. e4
  const trees = [
    {
      startFen: START_FEN,
      white: [rated(5, 'e4', rated(0, 'e5'))],
      black: [],
    },
    {
      startFen: BLACK_FIRST_FEN,
      white: [rated(1, 'e5', rated(2, 'Nf3'))],
      black: [],
    },
  ];

  // When the line from after 1. e4 is weighed
  const result = levelWeight(
    trees,
    buildExercise({ startFen: BLACK_FIRST_FEN, path: ['e5', 'Nf3'] }),
  );

  // Then white's own 2. Nf3 sets it
  expect(result).toBe(1);
});

it('throws when no trees have the start', () => {
  // Given no trees

  // When an exercise is weighed
  const weigh = () => levelWeight([], buildExercise());

  // Then it throws
  expect(weigh).toThrow(`No move trees start from ${START_FEN}`);
});
