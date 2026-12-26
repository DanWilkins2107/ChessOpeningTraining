import { expect, it } from 'vitest';
import { shortScore } from './shortScore';

it.each([
  [{ centipawns: 120 }, '1.20'],
  [{ centipawns: -120 }, '1.20'],
  [{ centipawns: 1234 }, '12.3'],
  [{ centipawns: 20000 }, '200'],
  [{ mate: -3 }, 'M3'],
])('writes %o unsigned, in four characters at most', (score, text) => {
  expect(shortScore(score)).toBe(text);
});
