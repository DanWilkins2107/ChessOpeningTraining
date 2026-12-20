import { expect, it } from 'vitest';
import { sameExercise } from './sameExercise';
import { exercise } from '../../tests-shared/exercise';

it('matches an exercise with the same type, side and path', () => {
  // Given two copies of the 1.e4 e5 line

  // When they are compared
  const same = sameExercise(
    exercise('line', 'e4', 'e5'),
    exercise('line', 'e4', 'e5'),
  );

  // Then they match
  expect(same).toBe(true);
});

it.each([
  ['type', exercise('split', 'e4', 'e5')],
  ['side', { ...exercise('line', 'e4', 'e5'), side: 'black' as const }],
  ['path', exercise('line', 'e4', 'c5')],
])('tells exercises apart by %s', (_, other) => {
  // Given the 1.e4 e5 line and an exercise differing from it

  // When they are compared
  const same = sameExercise(exercise('line', 'e4', 'e5'), other);

  // Then they don't match
  expect(same).toBe(false);
});

it('matches nothing against no exercise', () => {
  // Given no exercise to compare with

  // When the line is compared
  const same = sameExercise(exercise('line', 'e4', 'e5'), undefined);

  // Then it doesn't match
  expect(same).toBe(false);
});
