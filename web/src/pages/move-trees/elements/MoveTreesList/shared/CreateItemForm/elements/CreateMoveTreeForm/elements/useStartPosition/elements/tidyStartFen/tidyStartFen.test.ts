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
  [
    'keeps en passant after a black pawn jumps',
    '4k3/8/8/3Pp3/8/8/8/4K3 w - e6 0 1',
    '4k3/8/8/3Pp3/8/8/8/4K3 w - e6 0 1',
  ],
  [
    'keeps en passant after a white pawn jumps',
    '4k3/8/8/8/3pP3/8/8/4K3 b - e3 0 1',
    '4k3/8/8/8/3pP3/8/8/4K3 b - e3 0 1',
  ],
  [
    'drops en passant with no pawn to take',
    '4k3/8/8/3P4/8/8/8/4K3 w - e6 0 1',
    '4k3/8/8/3P4/8/8/8/4K3 w - - 0 1',
  ],
  [
    'drops en passant when the pawn there is the wrong colour',
    '4k3/8/8/3PP3/8/8/8/4K3 w - e6 0 1',
    '4k3/8/8/3PP3/8/8/8/4K3 w - - 0 1',
  ],
  [
    'drops en passant when a white pawn is on its square',
    '4k3/8/4P3/3Pp3/8/8/8/4K3 w - e6 0 1',
    '4k3/8/4P3/3Pp3/8/8/8/4K3 w - - 0 1',
  ],
  [
    'drops en passant when the black pawn has not left its square',
    '4k3/4p3/8/3Pp3/8/8/8/4K3 w - e6 0 1',
    '4k3/4p3/8/3Pp3/8/8/8/4K3 w - - 0 1',
  ],
  [
    'drops en passant when a black piece is on its square',
    '4k3/8/8/8/3pP3/4n3/8/4K3 b - e3 0 1',
    '4k3/8/8/8/3pP3/4n3/8/4K3 b - - 0 1',
  ],
  [
    'drops en passant when the white pawn has not left its square',
    '4k3/8/8/8/3pP3/8/4P3/4K3 b - e3 0 1',
    '4k3/8/8/8/3pP3/8/4P3/4K3 b - - 0 1',
  ],
])('%s', (_, typed, expected) => {
  // Given a typed FEN

  // When it is tidied
  // Then only castling and en passant the pieces allow are left
  expect(tidyStartFen(typed)).toBe(expected);
});
