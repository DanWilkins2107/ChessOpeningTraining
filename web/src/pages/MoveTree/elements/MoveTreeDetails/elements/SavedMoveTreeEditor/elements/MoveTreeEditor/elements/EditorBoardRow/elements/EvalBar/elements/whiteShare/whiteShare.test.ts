import { expect, it } from 'vitest';
import { whiteShare } from './whiteShare';

it('splits the bar evenly when neither side is ahead', () => {
  expect(whiteShare({ centipawns: 0 })).toBe(50);
});

it('gives each side the same share for the same lead', () => {
  expect(whiteShare({ centipawns: 100 })).toBeCloseTo(59.87, 2);
  expect(whiteShare({ centipawns: -100 })).toBeCloseTo(40.13, 2);
});

it('fills the bar for whoever is mating', () => {
  expect(whiteShare({ mate: 4 })).toBe(100);
  expect(whiteShare({ mate: -4 })).toBe(0);
});
