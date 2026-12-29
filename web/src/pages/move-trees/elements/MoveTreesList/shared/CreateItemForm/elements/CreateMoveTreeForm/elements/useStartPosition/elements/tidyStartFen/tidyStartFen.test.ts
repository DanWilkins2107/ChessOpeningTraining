import { expect, it } from 'vitest';
import {
  BLACK_MOVE_4_FEN,
  START_FEN,
} from '../../../../../../../../../../../../tests-shared/startPosition';
import { tidyStartFen } from './tidyStartFen';

it.each([
  ['keeps a tidy FEN', BLACK_MOVE_4_FEN, BLACK_MOVE_4_FEN],
  ['trims spaces', ` ${START_FEN.replace(' w ', '   w ')}\n`, START_FEN],
  [
    'drops castling when the kings have moved',
    'r2k3r/8/8/8/8/8/8/R2K3R w KQkq - 0 1',
    'r2k3r/8/8/8/8/8/8/R2K3R w - - 0 1',
  ],
  [
    'drops castling with a missing rook',
    'r3k3/8/8/8/8/8/8/4K2R w KQkq - 0 1',
    'r3k3/8/8/8/8/8/8/4K2R w Kq - 0 1',
  ],
  [
    'adds no castling the FEN rules out',
    'r3k2r/8/8/8/8/8/8/R3K2R w Qk - 0 1',
    'r3k2r/8/8/8/8/8/8/R3K2R w Qk - 0 1',
  ],
])('%s', (_, typed, expected) => {
  // Given a typed FEN

  // When it is tidied
  // Then only castling the pieces allow is left
  expect(tidyStartFen(typed)).toBe(expected);
});
