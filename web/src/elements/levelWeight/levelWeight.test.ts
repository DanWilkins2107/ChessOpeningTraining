import { expect, it } from 'vitest';
import { levelWeight } from './levelWeight';
import type { PickedExercise } from '../PickedExercise/PickedExercise';
import { move, rated } from '../../tests-shared/moveNode';

const exercise = (
  type: PickedExercise['type'],
  ...path: string[]
): PickedExercise => ({
  type,
  side: 'white',
  path,
});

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
    white: [rated(level, 'e4', move('e5', rated(level, 'Nf3')))],
    black: [],
  };

  // When the line is weighed
  const result = levelWeight(trees, exercise('line', 'e4', 'e5', 'Nf3'));

  // Then it gets that level's weight
  expect(result).toBe(weight);
});

it('weighs a line by its lowest own move', () => {
  // Given a white line with 1.e4 at 3 and 2.Nf3 at 1, and 1...e5 at 0
  const trees = {
    white: [rated(3, 'e4', rated(0, 'e5', rated(1, 'Nf3')))],
    black: [],
  };

  // When the line is weighed
  const result = levelWeight(trees, exercise('line', 'e4', 'e5', 'Nf3'));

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
    white: [rated(5, 'e4', rated(1, 'e5'), rated(lowest, 'c5'))],
    black: [],
  };

  // When the split after 1.e4 is weighed
  const result = levelWeight(trees, exercise('split', 'e4'));

  // Then it gets that level's split weight
  expect(result).toBe(weight);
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
      white: [rated(5, 'e4', rated(level, 'e5', rated(5, 'Nf3')))],
      black: [],
    };

    // When the other-colour line is weighed
    const result = levelWeight(
      trees,
      exercise('otherColour', 'e4', 'e5', 'Nf3'),
    );

    // Then it gets that level's other-colour weight
    expect(result).toBe(weight);
  },
);
