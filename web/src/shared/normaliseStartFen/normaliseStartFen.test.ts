import { expect, it } from 'vitest';
import { BLACK_FIRST_FEN, START_FEN } from '../../tests-shared/startPosition';
import { normaliseStartFen } from './normaliseStartFen';

it.each([
  ['undefined', undefined, START_FEN],
  ['null', null, START_FEN],
  ['the normal start', START_FEN, START_FEN],
  [
    'other move counters',
    BLACK_FIRST_FEN.replace('0 1', '3 12'),
    BLACK_FIRST_FEN,
  ],
  [
    'an en passant square no capture can use',
    BLACK_FIRST_FEN.replace('- 0 1', 'e3 0 1'),
    BLACK_FIRST_FEN,
  ],
])('normalises %s', (_, startFen, expected) => {
  // Given a tree's start FEN

  // When it is normalised
  // Then equal positions give the same FEN
  expect(normaliseStartFen(startFen)).toBe(expected);
});
