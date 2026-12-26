import { expect, it } from 'vitest';
import { sameExercise } from './sameExercise';
import { buildExercise } from '../../../../shared/Exercise/Exercise.builder.test';
import { Side } from '../../../../shared/Side/Side';
import { BLACK_FIRST_FEN } from '../../../../tests-shared/startPosition';

it('matches an exercise with the same type, side, start and path', () => {
  // Given two copies of the 1.e4 e5 line

  // When they are compared
  const same = sameExercise(
    buildExercise({ path: ['e4', 'e5'] }),
    buildExercise({ path: ['e4', 'e5'] }),
  );

  // Then they match
  expect(same).toBe(true);
});

it.each([
  ['type', buildExercise({ type: 'split', path: ['e4', 'e5'] })],
  ['side', buildExercise({ side: Side.Black, path: ['e4', 'e5'] })],
  ['start', buildExercise({ startFen: BLACK_FIRST_FEN, path: ['e4', 'e5'] })],
  ['path', buildExercise({ path: ['e4', 'c5'] })],
])('tells exercises apart by %s', (_, other) => {
  // Given the 1.e4 e5 line and an exercise differing from it

  // When they are compared
  const same = sameExercise(buildExercise({ path: ['e4', 'e5'] }), other);

  // Then they don't match
  expect(same).toBe(false);
});

it('matches nothing against no exercise', () => {
  // Given no exercise to compare with

  // When the line is compared
  const same = sameExercise(buildExercise({ path: ['e4', 'e5'] }), undefined);

  // Then it doesn't match
  expect(same).toBe(false);
});
