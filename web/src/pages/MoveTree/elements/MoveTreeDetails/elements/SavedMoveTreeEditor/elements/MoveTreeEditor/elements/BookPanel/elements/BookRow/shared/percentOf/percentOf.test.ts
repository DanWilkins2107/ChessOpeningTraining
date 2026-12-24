import { expect, it } from 'vitest';
import { percentOf } from './percentOf';

it.each([
  [1, 4, 25],
  [1, 3, 33],
  [2, 3, 67],
  [0, 5, 0],
])('gives %i of %i as %i%%', (part, whole, percent) => {
  expect(percentOf(part, whole)).toBe(percent);
});
