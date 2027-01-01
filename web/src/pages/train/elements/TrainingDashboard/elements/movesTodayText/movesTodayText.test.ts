import { expect, it } from 'vitest';
import { movesTodayText } from './movesTodayText';

it.each([
  [0, '0 moves trained today'],
  [1, '1 move trained today'],
  [2, '2 moves trained today'],
])('says %i as "%s"', (moves, text) => {
  // Given that many moves trained today

  // When they are put into words
  const result = movesTodayText(moves);

  // Then only one move is singular
  expect(result).toBe(text);
});
