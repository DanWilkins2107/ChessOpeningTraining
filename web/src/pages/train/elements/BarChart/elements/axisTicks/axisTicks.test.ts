import { expect, it } from 'vitest';
import { axisTicks } from './axisTicks';

it.each([
  [0, [0, 1]],
  [3, [0, 1, 2, 3]],
  [9, [0, 5, 10]],
  [67, [0, 20, 40, 60, 80]],
  [100, [0, 25, 50, 75, 100]],
  [430, [0, 200, 400, 600]],
])('covers up to %s with %j', (max, ticks) => {
  // Given the largest value on a chart

  // When its axis is worked out
  const axis = axisTicks(max);

  // Then the ticks are round numbers that reach it
  expect(axis).toEqual(ticks);
});
