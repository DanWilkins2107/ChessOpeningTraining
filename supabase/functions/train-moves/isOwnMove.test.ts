import { expect, it } from 'vitest';
import { isOwnMove } from './isOwnMove';

const START = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq -';
const AFTER_E4 = 'rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -';

it.each([
  [START, 'white', true],
  [START, 'black', false],
  [AFTER_E4, 'white', false],
  [AFTER_E4, 'black', true],
] as const)('from %s, a %s user owns the move: %s', (position, side, own) => {
  expect(isOwnMove({ position, side })).toBe(own);
});
