import { expect, it } from 'vitest';
import { recencyWeight } from './recencyWeight';
import { buildExercise } from '../../../../shared/Exercise/Exercise.builder.test';

const e5Line = buildExercise({ type: 'line', path: ['e4', 'e5', 'Nf3'] });
const c5Line = buildExercise({ type: 'line', path: ['e4', 'c5', 'Nf3'] });
const split = buildExercise({ type: 'split', path: ['e4'] });

it('leaves exercises alone with nothing picked yet', () => {
  // Given no recent picks

  // When the line is weighed
  const weight = recencyWeight(e5Line, []);

  // Then it keeps its full weight
  expect(weight).toBe(1);
});

it('holds back the last pick and its type', () => {
  // Given the 1...e5 line picked last

  // When each exercise is weighed
  const weights = [e5Line, c5Line, split].map((exercise) =>
    recencyWeight(exercise, [e5Line]),
  );

  // Then that line weighs 0.01 x 0.6, the other line 0.6, the split 1
  expect(weights).toEqual([
    expect.closeTo(0.006),
    expect.closeTo(0.6),
    expect.closeTo(1),
  ]);
});

it('holds back the pick before last and its type less', () => {
  // Given the 1...e5 line picked before the split, which was picked last

  // When each exercise is weighed
  const weights = [e5Line, c5Line, split].map((exercise) =>
    recencyWeight(exercise, [e5Line, split]),
  );

  // Then that line weighs 0.1 x 0.8, the other line 0.8, the split 0.01 x 0.6
  expect(weights).toEqual([
    expect.closeTo(0.08),
    expect.closeTo(0.8),
    expect.closeTo(0.006),
  ]);
});

it('looks back only two picks', () => {
  // Given the 1...e5 line picked three picks ago, then two splits

  // When the line is weighed
  const weight = recencyWeight(e5Line, [e5Line, split, split]);

  // Then it keeps its full weight
  expect(weight).toBe(1);
});
