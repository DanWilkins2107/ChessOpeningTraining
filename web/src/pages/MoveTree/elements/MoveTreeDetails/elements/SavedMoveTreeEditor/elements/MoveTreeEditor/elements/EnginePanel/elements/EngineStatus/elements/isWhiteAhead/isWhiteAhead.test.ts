import { expect, it } from 'vitest';
import { isWhiteAhead } from './isWhiteAhead';

it.each([
  [{ centipawns: 1 }, true],
  [{ centipawns: 0 }, true],
  [{ centipawns: -1 }, false],
  [{ mate: 1 }, true],
  [{ mate: -1 }, false],
])('reads %o as white ahead: %s', (score, ahead) => {
  expect(isWhiteAhead(score)).toBe(ahead);
});
