import { expect, it } from 'vitest';
import { formatScore } from './formatScore';

it.each([
  [{ centipawns: 34 }, '+0.34'],
  [{ centipawns: 0 }, '0.00'],
  [{ centipawns: -120 }, '-1.20'],
  [{ mate: 3 }, 'M3'],
  [{ mate: -3 }, '-M3'],
])('writes %o as %s', (score, text) => {
  expect(formatScore(score)).toBe(text);
});
