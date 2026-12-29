import { normaliseStartFen } from '../../../../../../shared/normaliseStartFen/normaliseStartFen';
import { Side } from '../../../../../../shared/Side/Side';
import type { TestLine } from '../../shared/TestLine/TestLine';

const startFen = normaliseStartFen();

const inOrder = (
  type: 'line' | 'otherColour',
  side: Side,
  moves: string,
  askedMoveIndexes: number[],
): TestLine => ({
  type,
  side,
  startFen,
  path: moves.split(' '),
  askedMoveIndexes,
});

const split = (
  type: 'split' | 'ownSplit',
  side: Side,
  moves: string,
  replies: string[],
): TestLine => ({ type, side, startFen, path: moves.split(' '), replies });

// TODO 1a5bdf95 2027-02-25: replace with the lines the start-daily-test edge function returns.
export const STUB_LINES: TestLine[] = [
  inOrder('line', Side.White, 'e4 e5 Nf3 Nc6 d4 exd4 Nxd4', [0, 2, 4, 6]),
  split('split', Side.White, 'e4', ['e5', 'c5', 'e6', 'c6']),
  inOrder('line', Side.Black, 'e4 c6 d4 d5 e5 Bf5', [1, 3, 5]),
  split('ownSplit', Side.White, 'e4 e5 Nf3 Nc6', ['Bb5', 'Bc4', 'd4']),
  inOrder(
    'otherColour',
    Side.Black,
    'd4 d5 c4 c6 Nf3 Nf6 Nc3 dxc4 a4',
    [2, 4, 6, 8],
  ),
  split('split', Side.Black, 'e4 c6 d4 d5', ['Nc3', 'e5', 'exd5']),
  inOrder('line', Side.White, 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3', [4, 6, 8]),
  inOrder(
    'otherColour',
    Side.White,
    'e4 e5 Nc3 Nf6 f4 d5 fxe5 Nxe4',
    [1, 3, 5, 7],
  ),
  split('ownSplit', Side.Black, 'd4', ['d5', 'Nf6']),
  inOrder('line', Side.White, 'e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3', [2, 4, 6, 8]),
];
