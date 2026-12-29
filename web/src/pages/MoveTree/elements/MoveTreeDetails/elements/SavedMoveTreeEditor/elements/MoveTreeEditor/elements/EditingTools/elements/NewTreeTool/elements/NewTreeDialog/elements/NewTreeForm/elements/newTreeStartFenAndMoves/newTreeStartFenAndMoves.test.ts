import { expect, it } from 'vitest';
import { move } from '../../../../../../../../../../../../../../../../../../tests-shared/moveNode';
import { BLACK_MOVE_4_FEN } from '../../../../../../../../../../../../../../../../../../tests-shared/startPosition';
import { newTreeStartFenAndMoves } from './newTreeStartFenAndMoves';

const LATER_MOVES = [move('O-O', move('d6')), move('d3')];
const SOURCE = {
  name: 'Italian Game',
  side: 'white' as const,
  startFen: BLACK_MOVE_4_FEN,
  folderId: null,
  moves: [move('Nf6', ...LATER_MOVES)],
  line: ['Nf6'],
};
const AFTER_NF6_FEN =
  'r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2P2N2/PP1P1PPP/RNBQK2R w KQkq - 1 5';

it.each([
  ['the line', true, false, BLACK_MOVE_4_FEN, [move('Nf6')]],
  ['the line and later moves', true, true, BLACK_MOVE_4_FEN, SOURCE.moves],
  ['no moves', false, false, AFTER_NF6_FEN, []],
  ['the later moves', false, true, AFTER_NF6_FEN, LATER_MOVES],
])(
  'starts with %s: earlier moves %s, removing %s',
  (_, includeEarlierMoves, removeFromExistingTree, startFen, moves) => {
    expect(
      newTreeStartFenAndMoves(SOURCE, {
        includeEarlierMoves,
        removeFromExistingTree,
      }),
    ).toEqual({
      startFen,
      moves,
    });
  },
);
