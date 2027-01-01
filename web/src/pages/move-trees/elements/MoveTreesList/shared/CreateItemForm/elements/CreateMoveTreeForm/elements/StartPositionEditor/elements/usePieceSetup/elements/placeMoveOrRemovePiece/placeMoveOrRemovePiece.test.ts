import { expect, it } from 'vitest';
import { PIECES } from '../../../../../../../../../../../../../../shared/pieces/pieces.constants';
import { placeMoveOrRemovePiece } from './placeMoveOrRemovePiece';

it.each([
  [
    'places a white piece',
    '4k3/8/8/8/8/8/8/4K3 w - - 0 1',
    'Q',
    { to: 'd5' },
    '4k3/8/8/3Q4/8/8/8/4K3 w - - 0 1',
  ],
  [
    'places a black piece over the one there',
    '4k3/8/8/3Q4/8/8/8/4K3 b - - 0 1',
    'n',
    { to: 'd5' },
    '4k3/8/8/3n4/8/8/8/4K3 b - - 0 1',
  ],
  [
    'moves a piece',
    '4k3/8/8/3Q4/8/8/8/4K3 w - - 0 1',
    'Q',
    { from: 'd5', to: 'a8' },
    'Q3k3/8/8/8/8/8/8/4K3 w - - 0 1',
  ],
  [
    'removes a piece',
    '4k3/8/8/3Q4/8/8/8/4K3 w - - 0 1',
    'Q',
    { from: 'd5' },
    '4k3/8/8/8/8/8/8/4K3 w - - 0 1',
  ],
  [
    'moves the king already there instead of adding a second',
    '4k3/8/8/8/8/8/8/4K3 w - - 0 1',
    'K',
    { to: 'g1' },
    '4k3/8/8/8/8/8/8/6K1 w - - 0 1',
  ],
  [
    'replaces both kings of a colour with the one placed',
    '4k3/8/8/8/8/8/8/K3K3 w - - 0 1',
    'K',
    { to: 'g1' },
    '4k3/8/8/8/8/8/8/6K1 w - - 0 1',
  ],
  [
    'keeps only the king moved when two share a colour',
    '4k3/8/8/8/8/8/8/K3K3 w - - 0 1',
    'K',
    { from: 'a1', to: 'a2' },
    '4k3/8/8/8/8/8/K7/8 w - - 0 1',
  ],
  [
    'removes only one of two kings of a colour',
    '4k3/8/8/8/8/8/8/K3K3 w - - 0 1',
    'K',
    { from: 'a1' },
    '4k3/8/8/8/8/8/8/4K3 w - - 0 1',
  ],
  [
    'allows castling when a king and rook are put at home',
    '4k3/8/8/8/8/8/8/4K3 w - - 0 1',
    'R',
    { to: 'h1' },
    '4k3/8/8/8/8/8/8/4K2R w K - 0 1',
  ],
  [
    'rules out castling when the rook leaves home',
    'r3k2r/8/8/8/8/8/8/R3K2R w KQkq - 0 1',
    'R',
    { from: 'h1', to: 'h4' },
    'r3k2r/8/8/8/7R/8/8/R3K3 w Qkq - 0 1',
  ],
  [
    'keeps castling ruled out for pieces that stay at home',
    'r3k2r/8/8/8/8/8/8/R3K2R w Kk - 0 1',
    'P',
    { to: 'a2' },
    'r3k2r/8/8/8/8/8/P7/R3K2R w Kk - 0 1',
  ],
  [
    'forgets en passant and the move count',
    '4k3/8/8/3Pp3/8/8/8/4K3 w - e6 3 9',
    'P',
    { to: 'a2' },
    '4k3/8/8/3Pp3/8/8/P7/4K3 w - - 0 1',
  ],
])('%s', (_, fen, letter, squares, expected) => {
  // Given a position

  // When a piece is put somewhere
  // Then only that piece, and the castling it affects, changes
  expect(placeMoveOrRemovePiece(fen, PIECES[letter], squares)).toBe(expected);
});
