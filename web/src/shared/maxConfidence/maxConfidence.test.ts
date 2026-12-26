import { expect, it } from 'vitest';
import { maxConfidence } from './maxConfidence';

it.each([
  ['own', 5],
  ['opponent', 2],
] as const)('caps an %s move at %i', (mover, max) => {
  // Given who plays the move

  // When its maximum is found
  // Then your moves allow 5 and the opponent's 2
  expect(maxConfidence(mover)).toBe(max);
});
