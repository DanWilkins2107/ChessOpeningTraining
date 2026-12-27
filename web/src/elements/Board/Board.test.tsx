import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { act, fireEvent, render, screen } from '@testing-library/react';
import type { ReactNode } from 'react';
import { afterEach, expect, it, vi } from 'vitest';
import { authUserQuery } from '../../shared/authUserQuery/authUserQuery';
import { buildUser } from '../../tests-shared/buildUser';
import { Board } from './Board';
import { failRequestsTo } from '../../tests-shared/failRequestsTo';
import { withLoadedSettings } from '../../tests-shared/withLoadedSettings';

afterEach(() => {
  vi.restoreAllMocks();
});

const LONE_WHITE_KING = '8/8/8/8/8/8/8/4K3 w - - 0 1';

const loadingBoard = () =>
  screen.queryByRole('status', { name: 'Loading board' });

const chessBoard = () => screen.queryByRole('grid', { name: 'Chess board' });

const renderBoard = (position: Promise<string>) =>
  render(withLoadedSettings(<Board position={position} orientation="white" />));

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
      withLoadedSettings(<Board position={position} orientation="black" />),
    );
  });

  // Then it does not flash back to the loading board
  expect(chessBoard()).toBeInTheDocument();
  expect(loadingBoard()).not.toBeInTheDocument();
});

const renderPlayableBoard = (
  wrap: (board: ReactNode) => ReactNode = withLoadedSettings,
) =>
  act(async () =>
    render(
      wrap(
        <Board
          position={Promise.resolve(LONE_WHITE_KING)}
          orientation="white"
          onMove={() => {}}
        />,
      ),
    ),
  );

const king = () => screen.getByRole('gridcell', { name: 'e1, white king' });

const pieceImage = (container: HTMLElement) =>
  container.querySelector('.board-piece');

it('animates and shows move hints when both settings are on', async () => {
  // Given a user with both settings on
  const { container } = await renderPlayableBoard();

  // When the king is clicked
  fireEvent.click(king());

  // Then its square is marked, and pieces can slide
  expect(king()).toHaveClass('board-square-selected');
  expect(pieceImage(container)).not.toHaveClass('board-piece-still');
});

it('hides move hints when only that setting is off', async () => {
  // Given a user who turned move hints off
  const { container } = await renderPlayableBoard((board) =>
    withLoadedSettings(board, { animate_pieces: true, show_move_hints: false }),
  );

  // When the king is clicked
  fireEvent.click(king());

  // Then its square is not marked, and pieces can still slide
  expect(king()).not.toHaveClass('board-square-selected');
  expect(pieceImage(container)).not.toHaveClass('board-piece-still');
});

it('keeps pieces still when only that setting is off', async () => {
  // Given a user who turned animation off
  const { container } = await renderPlayableBoard((board) =>
    withLoadedSettings(board, { animate_pieces: false, show_move_hints: true }),
  );

  // When the king is clicked
  fireEvent.click(king());

  // Then pieces do not slide, and its square is still marked
  expect(pieceImage(container)).toHaveClass('board-piece-still');
  expect(king()).toHaveClass('board-square-selected');
});

it('is playable with both on when the settings fail to load', async () => {
  // Given a signed-in user whose settings fail to load
  failRequestsTo('/profiles');
  const client = new QueryClient({
    defaultOptions: { queries: { retry: false, staleTime: Infinity } },
  });
  client.setQueryData(authUserQuery.queryKey, buildUser());

  // When the board renders and the king is clicked
  const { container } = await renderPlayableBoard((board) => (
    <QueryClientProvider client={client}>{board}</QueryClientProvider>
  ));
  await vi.waitFor(() =>
    expect(
      client
        .getQueryCache()
        .getAll()
        .map((q) => q.state.status),
    ).toContain('error'),
  );
  fireEvent.click(king());

  // Then it behaves as if both settings were on
  expect(king()).toHaveClass('board-square-selected');
  expect(pieceImage(container)).not.toHaveClass('board-piece-still');
});
