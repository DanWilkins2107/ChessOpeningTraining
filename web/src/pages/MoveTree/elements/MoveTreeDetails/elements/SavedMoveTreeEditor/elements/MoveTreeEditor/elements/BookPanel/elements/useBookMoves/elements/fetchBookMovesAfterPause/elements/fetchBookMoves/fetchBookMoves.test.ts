import { afterEach, expect, it, vi } from 'vitest';
import {
  bookReply,
  stubLichessBook,
} from '../../../../../../../../../../../../../../tests-shared/lichessBook';
import { START_KEY } from '../../../../../../../../../../../../../../../../tests-shared/startPosition';
import { fetchBookMoves } from './fetchBookMoves';

afterEach(() => {
  vi.restoreAllMocks();
});

const { signal } = new AbortController();

it("asks for the position in Lichess's masters games", async () => {
  // Given a book with one move
  const book = stubLichessBook(() => bookReply(['e4', 3, 2, 1]));

  // When the start position is looked up
  const moves = await fetchBookMoves(START_KEY, signal);

  // Then the move comes back, from one abortable request without example games
  expect(moves).toEqual([{ san: 'e4', white: 3, draws: 2, black: 1 }]);
  expect(book).toHaveBeenCalledOnce();
  const [input, init] = book.mock.calls[0]!;
  const url = new URL(String(input));
  expect(url.origin + url.pathname).toBe(
    'https://explorer.lichess.org/masters',
  );
  expect(Object.fromEntries(url.searchParams)).toEqual({
    fen: START_KEY,
    topGames: '0',
  });
  expect(init?.signal).toBe(signal);
});

it('throws when Lichess refuses', async () => {
  stubLichessBook(() => () => new Response(null, { status: 429 }));

  await expect(fetchBookMoves(START_KEY, signal)).rejects.toThrow(
    'Opening book: HTTP 429',
  );
});

it('throws when the answer is not a book', async () => {
  stubLichessBook(() => () => Response.json({ moves: [{ san: 'e4' }] }));

  await expect(fetchBookMoves(START_KEY, signal)).rejects.toThrow('white');
});
