// @vitest-environment jsdom
import { act, renderHook, waitFor } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import { createQueryClient } from '../../../../../../../../../../../../elements/createQueryClient/createQueryClient';
import { BLACK_MOVE_4_FEN } from '../../../../../../../../../../../../tests-shared/startPosition';
import { queryWrapper } from '../../../../../../../../../../../../tests-shared/queryWrapper';
import {
  bookReply,
  stubLichessBook,
} from '../../../../../../../../../../tests-shared/lichessBook';
import { useBookMoves } from './useBookMoves';

afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
});

const openBook = (initialLine: string[], startFen?: string | null) =>
  renderHook(({ line }) => useBookMoves(line, startFen), {
    initialProps: { line: initialLine },
    wrapper: queryWrapper(createQueryClient()),
  });

const requestedPositions = (book: ReturnType<typeof stubLichessBook>) =>
  book.mock.calls.map(([input]) =>
    new URL(String(input)).searchParams.get('fen'),
  );

const E4_POSITION = 'rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -';

it('asks only for the position stopped on when moves are stepped through quickly', async () => {
  // Given a book opened at the start
  const book = stubLichessBook(() => bookReply(['e5', 1, 1, 1]));
  const { result, rerender } = openBook([]);

  // When stepping on before the pause is over
  rerender({ line: ['e4', 'e5'] });
  rerender({ line: ['e4'] });
  await waitFor(() => expect(result.current.data).toBeDefined());

  // Then only the last position was requested
  expect(requestedPositions(book)).toEqual([E4_POSITION]);
});

it('waits for a pause before asking', async () => {
  // Given a book just opened
  vi.useFakeTimers();
  const book = stubLichessBook(() => bookReply());
  openBook([]);

  // When the pause is almost over, then nothing has been requested
  await act(() => vi.advanceTimersByTimeAsync(249));
  expect(book).not.toHaveBeenCalled();

  // When it is over, then the position is
  await act(() => vi.advanceTimersByTimeAsync(1));
  expect(book).toHaveBeenCalledOnce();
});

it('reuses the moves when a position comes back by another move order', async () => {
  // Given the book for 1. Nf3 Nf6 2. Nc3, left for a day
  vi.useFakeTimers();
  const book = stubLichessBook(() => bookReply(['d5', 1, 1, 1]));
  const { result, rerender } = openBook(['Nf3', 'Nf6', 'Nc3']);
  await act(() => vi.advanceTimersByTimeAsync(300));
  rerender({ line: ['e4'] });
  await act(() => vi.advanceTimersByTimeAsync(24 * 60 * 60 * 1000));
  book.mockClear();

  // When it is reached as 1. Nc3 Nf6 2. Nf3
  rerender({ line: ['Nc3', 'Nf6', 'Nf3'] });

  // Then its moves show at once, and it isn't requested again
  expect(result.current.data).toEqual([
    { san: 'd5', white: 1, draws: 1, black: 1 },
  ]);
  await act(() => vi.advanceTimersByTimeAsync(300));
  expect(book).not.toHaveBeenCalled();
});

it('asks again after a failure when the position comes back', async () => {
  // Given a position whose request failed, and another that loaded
  const book = stubLichessBook(() => () => new Response(null, { status: 429 }));
  const { result, rerender } = openBook([]);
  await waitFor(() => expect(result.current.isError).toBe(true));
  book.mockImplementation(async () => bookReply(['e4', 1, 1, 1])());
  rerender({ line: ['e4'] });
  await waitFor(() => expect(result.current.data).toBeDefined());

  // When the user steps back to it
  rerender({ line: [] });
  expect(result.current.data).toBeUndefined();

  // Then its moves load
  await waitFor(() => expect(result.current.data).toHaveLength(1));
});

it('asks for the position reached from the start FEN', async () => {
  // Given a tree starting after 4. c3
  const book = stubLichessBook(() => bookReply(['d4', 1, 1, 1]));

  // When the book is opened on 4... Nf6
  const { result } = openBook(['Nf6'], BLACK_MOVE_4_FEN);
  await waitFor(() => expect(result.current.data).toBeDefined());

  // Then it asks for that position
  expect(requestedPositions(book)).toEqual([
    'r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2P2N2/PP1P1PPP/RNBQK2R w KQkq -',
  ]);
});
