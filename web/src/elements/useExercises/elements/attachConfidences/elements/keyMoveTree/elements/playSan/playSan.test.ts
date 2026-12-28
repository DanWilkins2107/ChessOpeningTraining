import { Chess } from 'chess.ts';
import { expect, it } from 'vitest';
import { START_FEN } from '../../../../../../../../tests-shared/startPosition';
import { playSan } from './playSan';

it.each([
  ['a pawn push', START_FEN, 'e4'],
  ['a piece move', START_FEN, 'Nf3'],
  ['a pawn capture', '4k3/8/8/3p4/2P1P3/8/8/4K3 w - - 0 1', 'cxd5'],
  ['a capture en passant', '4k3/8/8/3pP3/8/8/8/4K3 w - d6 0 1', 'exd6'],
  ['a move naming its file', '4k3/8/8/8/8/8/K7/R6R w - - 0 1', 'Rhd1'],
  ['a move naming its rank', '4k3/8/R7/8/8/8/8/R3K3 w - - 0 1', 'R1a3'],
  // The knight on c3 could also reach e2, but it is pinned.
  ['the unpinned piece', '4k3/8/8/8/1b6/2N5/8/4K1N1 w - - 0 1', 'Ne2'],
  ['a check', '4k3/8/8/8/8/8/8/R3K3 w - - 0 1', 'Ra8+'],
  ['kingside castling', '4k3/8/8/8/8/8/8/R3K2R w KQ - 0 1', 'O-O'],
  ['queenside castling', '4k3/8/8/8/8/8/8/R3K2R w KQ - 0 1', 'O-O-O'],
  ['a promotion', '8/P7/8/8/8/8/8/K6k w - - 0 1', 'a8=N'],
  ['a promotion by capture', '1r6/P7/8/8/8/8/8/K6k w - - 0 1', 'axb8=Q'],
])('plays %s as chess.move does', (_, fen, san) => {
  // Given the position after chess.move plays it
  const expected = new Chess(fen);
  expect(expected.move(san)).not.toBeNull();

  // When it is played
  const next = playSan(new Chess(fen).state, san);

  // Then the position is the same
  expect(next?.fen).toBe(expected.fen());
});

it.each(['e5', 'Nd4', 'Bb5', 'O-O', 'exd3', 'junk'])(
  'refuses %s from the start',
  (san) => {
    expect(playSan(new Chess().state, san)).toBeNull();
  },
);

it.each([
  // The e-pawn is pinned to its king.
  [
    'a move that exposes the king',
    '4r1k1/8/8/3p4/4P3/8/8/4K3 w - - 0 1',
    'exd5',
  ],
  ['a pawn reaching the end unpromoted', '8/P7/8/8/8/8/8/K6k w - - 0 1', 'a8'],
])('refuses %s', (_, fen, san) => {
  expect(playSan(new Chess(fen).state, san)).toBeNull();
});
