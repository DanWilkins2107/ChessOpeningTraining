import { render } from '@testing-library/react';
import { expect, it } from 'vitest';
import { Side } from '../../../../../../../../shared/Side/Side';
import { move } from '../../../../../../../../tests-shared/moveNode';
import { MiniBoard } from './MiniBoard';

const OPENING = {
  id: 'test',
  name: 'Test',
  side: Side.White,
  levels: [],
  moves: [
    move(
      'e4',
      move('e5', move('Nf3', move('Nc6', move('Bc4', move('Bc5'))))),
      move('c5'),
    ),
  ],
};

const KINGS_AND_ROOK = '4k3/8/8/8/8/8/8/4K2R w - - 0 1';

// One string per rank, top to bottom, with a dot for an empty square.
const shownRanks = (container: HTMLElement) => {
  const squares = [...container.querySelectorAll('.mini-board > span')].map(
    (square) =>
      square
        .querySelector('img')
        ?.getAttribute('src')
        ?.match(/([wb][KQRBNP])\.svg/)?.[1] ?? '.',
  );
  return Array.from({ length: 8 }, (_, rank) =>
    squares.slice(rank * 8, rank * 8 + 8).join(' '),
  );
};

it('shows an opening five moves into its main line', () => {
  // Given an opening with a sideline and a sixth move

  // When its board shows
  const { container } = render(<MiniBoard tree={OPENING} />);

  // Then the main line's fifth move is the last one played
  expect(shownRanks(container)).toEqual([
    'bR . bB bQ bK bB bN bR',
    'bP bP bP bP . bP bP bP',
    '. . bN . . . . .',
    '. . . . bP . . .',
    '. . wB . wP . . .',
    '. . . . . wN . .',
    'wP wP wP wP . wP wP wP',
    'wR wN wB wQ wK . . wR',
  ]);
});

it.each([
  [Side.White, '. . . . bK . . .', '. . . . wK . . wR'],
  [Side.Black, 'wR . . wK . . . .', '. . . bK . . . .'],
])('shows an endgame from its start, seen by %s', (side, top, bottom) => {
  // Given an endgame
  const endgame = { ...OPENING, side, startFen: KINGS_AND_ROOK };

  // When its board shows
  const { container } = render(<MiniBoard tree={endgame} />);

  // Then no moves are played, and their side is at the bottom
  const ranks = shownRanks(container);
  expect([ranks[0], ranks[7]]).toEqual([top, bottom]);
});
