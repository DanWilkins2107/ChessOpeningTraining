import { act, render, screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import { linePosition } from '../../shared/linePosition/linePosition';
import { Board } from './Board';

const LONE_WHITE_KING = '8/8/8/8/8/8/8/4K3 w - - 0 1';

const loadingBoard = () =>
  screen.queryByRole('status', { name: 'Loading board' });

const chessBoard = () => screen.queryByRole('grid', { name: 'Chess board' });

const renderBoard = (position: Promise<string>) =>
  render(
    <Board
      position={position}
      orientation="white"
      animatePieces={false}
      showMoveHints={false}
    />,
  );

it('shows the loading board while the position is on its way', () => {
  // Given a position that has not arrived
  const position = new Promise<string>(() => {});

  // When the board renders
  renderBoard(position);

  // Then it shows the loading board
  expect(loadingBoard()).toBeInTheDocument();
  expect(chessBoard()).not.toBeInTheDocument();
});

it('draws the position once it arrives', async () => {
  // Given a position, already arrived
  const position = Promise.resolve(LONE_WHITE_KING);

  // When the board renders
  await act(async () => {
    renderBoard(position);
  });

  // Then it swaps the loading board for the position
  expect(chessBoard()).toBeInTheDocument();
  expect(loadingBoard()).not.toBeInTheDocument();
  expect(
    screen.getByRole('gridcell', { name: 'e1, white king' }),
  ).toBeInTheDocument();
});

it('stays loading when the position fails', async () => {
  // Given a position that fails
  const position = Promise.reject(new Error('moves fetch failed'));

  // When the board renders and the failure lands
  await act(async () => {
    renderBoard(position);
  });

  // Then it keeps showing the loading board, with no error of its own
  expect(loadingBoard()).toBeInTheDocument();
  expect(chessBoard()).not.toBeInTheDocument();
  expect(screen.queryByRole('alert')).not.toBeInTheDocument();
});

it('keeps the position drawn when the board re-renders', async () => {
  // Given a board that has drawn its position
  const position = Promise.resolve(LONE_WHITE_KING);
  const { rerender } = await act(async () => renderBoard(position));

  // When it re-renders with a new orientation
  act(() => {
    rerender(
      <Board
        position={position}
        orientation="black"
        animatePieces={false}
        showMoveHints={false}
      />,
    );
  });

  // Then it does not flash back to the loading board
  expect(chessBoard()).toBeInTheDocument();
  expect(loadingBoard()).not.toBeInTheDocument();
});

it.each([
  { shown: 'shows', hideCoordinates: false, count: 1 },
  { shown: 'hides', hideCoordinates: true, count: 0 },
])('$shown the coordinates', ({ hideCoordinates, count }) => {
  // Given a position
  const position = linePosition([], LONE_WHITE_KING);

  // When the board renders
  render(
    <Board
      position={position}
      orientation="white"
      animatePieces={false}
      showMoveHints={false}
      hideCoordinates={hideCoordinates}
    />,
  );

  // Then its files and ranks are labelled or not
  expect(screen.queryAllByText('a')).toHaveLength(count);
  expect(screen.queryAllByText('8')).toHaveLength(count);
});
