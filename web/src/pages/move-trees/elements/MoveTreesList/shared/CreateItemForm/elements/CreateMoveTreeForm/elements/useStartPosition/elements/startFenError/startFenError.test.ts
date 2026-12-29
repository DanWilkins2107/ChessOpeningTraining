import { expect, it } from 'vitest';
import {
  BLACK_FIRST_FEN,
  START_FEN,
} from '../../../../../../../../../../../../tests-shared/startPosition';
import { startFenError } from './startFenError';

it.each([
  ['the normal start', START_FEN],
  ['Black to move', BLACK_FIRST_FEN],
  ['spaces around it', `  ${START_FEN} `],
  ['the side to move in check', '4k3/8/8/8/8/8/8/4RK2 b - - 0 1'],
  ['pawns next to the end rows', '4k3/p7/8/8/8/8/P7/4K3 w - - 0 1'],
])('accepts %s', (_, fen) => {
  // Given a position a tree can start from

  // When it is checked
  // Then nothing is wrong
  expect(startFenError(fen)).toBeUndefined();
});

const INVALID = 'Please enter a valid FEN.';
const END_ROW_PAWN = "Pawns can't be on the first or last row.";

it.each([
  ['', INVALID],
  ['4k3/8/8 w - - 0 1', INVALID],
  ['4k3/8/8/8/8/8/8/8 w - - 0 1', 'White needs one king.'],
  ['4k3/8/8/8/8/8/8/3KK3 w - - 0 1', 'White needs one king.'],
  ['8/8/8/8/8/8/8/4K3 w - - 0 1', 'Black needs one king.'],
  ['3kk3/8/8/8/8/8/8/4K3 w - - 0 1', 'Black needs one king.'],
  ['P3k3/8/8/8/8/8/8/4K3 w - - 0 1', END_ROW_PAWN],
  ['4k3/8/8/8/8/8/8/p3K3 w - - 0 1', END_ROW_PAWN],
  [
    '4k3/8/8/8/8/8/8/4RK2 w - - 0 1',
    "Black is in check, so it can't be White's move.",
  ],
  [
    '4rk2/8/8/8/8/8/8/4K3 b - - 0 1',
    "White is in check, so it can't be Black's move.",
  ],
])('says what is wrong with "%s"', (fen, expected) => {
  // Given a FEN no tree can start from

  // When it is checked
  // Then it says why
  expect(startFenError(fen)).toBe(expected);
});
