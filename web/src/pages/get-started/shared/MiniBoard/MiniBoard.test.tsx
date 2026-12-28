import { render } from '@testing-library/react';
import { expect, it } from 'vitest';
import { PIECES } from '../../../../shared/pieces/pieces.constants';
import { Side } from '../../../../shared/Side/Side';
import { MiniBoard } from './MiniBoard';

// 1. a4 (1. a3) 1... Kf8, from a pawn on a2 and both kings at home.
const drawnSquares = (side: Side, movesShown?: number) => {
  const { container } = render(
    <MiniBoard
      movesShown={movesShown}
      tree={{
        id: 'pawn_race',
        name: 'Pawn race',
        side,
        levels: [],
        startFen: '4k3/8/8/8/8/8/P7/4K3 w - - 0 1',
        moves: [
          { san: 'a4', children: [{ san: 'Kf8', children: [] }] },
          { san: 'a3', children: [] },
        ],
      }}
    />,
  );
  return [...container.querySelectorAll<HTMLElement>('[data-dark]')];
};

const piecesOn = (squares: HTMLElement[]) =>
  squares.flatMap((square, index) => {
    const image = square.querySelector('img')?.getAttribute('src');
    const piece = Object.values(PIECES).find((known) => known.image === image);
    return piece ? [[index, piece.name]] : [];
  });

it.each([
  [
    Side.White,
    [
      [5, 'black king'],
      [32, 'white pawn'],
      [60, 'white king'],
    ],
  ],
  [
    Side.Black,
    [
      [3, 'white king'],
      [31, 'white pawn'],
      [58, 'black king'],
    ],
  ],
])('shows the end of the main line from the %s side', (side, expected) => {
  // Given a tree with a sideline

  // When its board is drawn
  const squares = drawnSquares(side);

  // Then the main line has been played, seen from their side
  expect(piecesOn(squares)).toEqual(expected);
});

it.each([
  [0, 48],
  [1, 32],
])('stops %i moves into the main line', (movesShown, pawnSquare) => {
  // Given a tree with a longer main line

  // When its board is drawn part way through
  const squares = drawnSquares(Side.White, movesShown);

  // Then only those moves have been played
  expect(piecesOn(squares)).toEqual([
    [4, 'black king'],
    [pawnSquare, 'white pawn'],
    [60, 'white king'],
  ]);
});

it.each([Side.White, Side.Black])(
  'has a light square in the bottom right for %s',
  (side) => {
    // Given a tree

    // When its board is drawn
    const squares = drawnSquares(side);

    // Then the end of the row above is dark, and the last row alternates
    expect(squares.slice(-9).map(({ dataset }) => dataset.dark)).toEqual([
      'true',
      'true',
      'false',
      'true',
      'false',
      'true',
      'false',
      'true',
      'false',
    ]);
  },
);
