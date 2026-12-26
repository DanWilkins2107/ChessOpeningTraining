import { expect, it } from 'vitest';
import { arrowStrength } from './arrowStrength';

it.each([
  ['as good as the best', { centipawns: 18 }, { centipawns: 18 }, 1],
  ['nearly as good', { centipawns: 18 }, { centipawns: 11 }, 0.94],
  ['half a pawn worse', { centipawns: 0 }, { centipawns: -50 }, 0.54],
  ['the same for black', { centipawns: 0 }, { centipawns: 50 }, 0.54],
  ['two pawns worse', { centipawns: 0 }, { centipawns: -200 }, 0],
  [
    'two pawns worse but winning',
    { centipawns: 900 },
    { centipawns: 700 },
    0.64,
  ],
  ['a slower mate', { mate: 2 }, { mate: 5 }, 1],
  ['a slower mate for black', { mate: -2 }, { mate: -5 }, 1],
  ['level when there was a mate', { mate: 2 }, { centipawns: 0 }, 0],
  ['mated when it was level', { centipawns: 0 }, { mate: -2 }, 0],
])('scores a move %s', (_, best, score, strength) => {
  expect(arrowStrength(best, score)).toBeCloseTo(strength, 2);
});
