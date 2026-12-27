import { expect, it } from 'vitest';
import { parsePgn } from '../../src/pages/get-started/shared/readyMadeMoveTrees/elements/parsePgn/parsePgn';
import { Side } from '../../src/shared/Side/Side';
import { moveTreeProblems } from './readyMadeMoveTreesGate';

const KING_AND_PAWN = '4k3/8/4K3/4P3/8/8/8/8 w - - 0 1';

const problemsIn = (pgn: string, startFen?: string) =>
  moveTreeProblems({
    id: 'test',
    name: 'Test tree',
    side: Side.White,
    levels: ['under_800'],
    startFen,
    moves: parsePgn(pgn),
  });

it.each([
  ['an opening with a sideline', '1. e4 {Centre} e5 (1... c5 2. Nf3) 2. Bc4'],
  ['an endgame', '1. Kd6 Kd8 (1... Kf7 2. Kd7) 2. e6', KING_AND_PAWN],
])('accepts %s', (_, pgn, startFen) => {
  expect(problemsIn(pgn, startFen)).toEqual([]);
});

it.each([
  ['an illegal move', '1. e4 e5 2. Ke3', 'e4 e5 Ke3 is illegal'],
  [
    'an illegal move in a sideline',
    '1. e4 e5 (1... c5 2. Nf4) 2. Nf3',
    'e4 c5 Nf4 is illegal',
  ],
  ['text that is not a move', '1. e4 *', 'e4 * is illegal'],
  [
    'a move not written as the app writes it',
    '1. e4 f5 2. Qh5',
    'e4 f5 Qh5 should end in Qh5+',
  ],
  [
    'a sideline repeating the main move',
    '1. e4 e5 (1... e5 2. Nf3) 2. Bc4',
    'e4 e5 is in the tree twice',
  ],
  [
    'an empty comment',
    '1. e4 {}',
    'A move comment must be 1 to 1000 characters',
  ],
])('rejects %s', (_, pgn, problem) => {
  expect(problemsIn(pgn)).toEqual([`Test tree: ${problem}`]);
});

it('rejects an invalid start FEN', () => {
  expect(problemsIn('1. e4', 'nonsense')).toEqual([
    'Test tree: nonsense is not a valid start FEN',
  ]);
});
