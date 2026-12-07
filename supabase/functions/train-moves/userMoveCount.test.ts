import { expect, it } from 'vitest';
import { userMoveCount } from './userMoveCount';

it.each([
  ['white', 2],
  ['black', 1],
] as const)('counts the %s moves on a three-ply path', (side, count) => {
  expect(userMoveCount(['e4', 'c6', 'd4'], side)).toBe(count);
});
