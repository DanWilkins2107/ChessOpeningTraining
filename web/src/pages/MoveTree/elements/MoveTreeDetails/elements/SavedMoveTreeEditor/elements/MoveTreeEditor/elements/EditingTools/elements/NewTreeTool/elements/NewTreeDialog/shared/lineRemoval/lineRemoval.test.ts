import { expect, it } from 'vitest';
import type { MoveNode } from '../../../../../../../../../../../../../../../../shared/MoveNode/MoveNode';
import { move } from '../../../../../../../../../../../../../../../../tests-shared/moveNode';
import { BLACK_MOVE_4_FEN } from '../../../../../../../../../../../../../../../../tests-shared/startPosition';
import { lineRemoval } from './lineRemoval';

const removalOf = (
  moves: MoveNode[],
  line: string[],
  startFen: string | null = null,
  includeEarlierMoves = true,
) =>
  lineRemoval(
    {
      name: 'Italian Game',
      side: 'white',
      startFen,
      folderId: null,
      moves,
      line,
    },
    includeEarlierMoves,
  );

// 1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. c3, with 2... d6 as a sideline
const NC6 = move('Nc6', move('Bc4', move('Bc5', move('c3'))));
const GAME = [move('e4', move('e5', move('Nf3', NC6, move('d6'))))];

it('keeps the moves another line uses', () => {
  const line = ['e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Bc5', 'c3'];

  expect(removalOf(GAME, line)).toEqual({
    linesToFirstRemovedMoves: [['e4', 'e5', 'Nf3', 'Nc6']],
    hasLaterMoves: false,
    removedMovesText: '2... Nc6 to 4. c3',
    emptiesTree: false,
  });
});

it('names a single move alone', () => {
  const line = ['e4', 'e5', 'Nf3', 'd6'];

  expect(removalOf(GAME, line)).toMatchObject({
    linesToFirstRemovedMoves: [line],
    removedMovesText: '2... d6',
  });
});

it.each([
  [['Bc4'], '2... Nc6 to 3. Bc4 and the 2 moves after'],
  [['Bc4', 'Bc5'], '2... Nc6 to 3... Bc5 and the move after'],
])('takes the moves after 2... Nc6 %j too', (rest, removedMovesText) => {
  const line = ['e4', 'e5', 'Nf3', 'Nc6', ...rest];

  expect(removalOf(GAME, line)).toMatchObject({
    linesToFirstRemovedMoves: [['e4', 'e5', 'Nf3', 'Nc6']],
    hasLaterMoves: true,
    removedMovesText,
  });
});

it('counts the sidelines after the line, and says when nothing is left', () => {
  expect(removalOf(GAME, ['e4', 'e5'])).toEqual({
    linesToFirstRemovedMoves: [['e4']],
    hasLaterMoves: true,
    removedMovesText: '1. e4 to 1... e5 and the 6 moves after',
    emptiesTree: true,
  });
});

it('leaves the other first moves', () => {
  const moves = [move('e4', move('e5')), move('d4')];

  expect(removalOf(moves, ['e4', 'e5'])).toMatchObject({
    linesToFirstRemovedMoves: [['e4']],
    emptiesTree: false,
  });
});

it('numbers the moves on from a start FEN', () => {
  const moves = [move('Nf6', move('d4'))];

  expect(removalOf(moves, ['Nf6', 'd4'], BLACK_MOVE_4_FEN)).toMatchObject({
    removedMovesText: '4... Nf6 to 5. d4',
  });
});

it('takes only the moves after the line without the earlier moves', () => {
  const line = ['e4', 'e5', 'Nf3'];

  expect(removalOf(GAME, line, null, false)).toEqual({
    linesToFirstRemovedMoves: [
      [...line, 'Nc6'],
      [...line, 'd6'],
    ],
    hasLaterMoves: true,
    removedMovesText: 'the 5 moves after 2. Nf3',
    emptiesTree: false,
  });
});

it('takes nothing from the end of a line without the earlier moves', () => {
  const line = ['e4', 'e5', 'Nf3', 'd6'];

  expect(removalOf(GAME, line, null, false)).toMatchObject({
    linesToFirstRemovedMoves: [],
    hasLaterMoves: false,
  });
});
