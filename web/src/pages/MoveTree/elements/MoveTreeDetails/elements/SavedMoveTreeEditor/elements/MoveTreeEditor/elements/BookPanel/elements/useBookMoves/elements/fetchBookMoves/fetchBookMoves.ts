import { z } from '../../../../../../../../../../../../../../z';
import type { BookMove } from '../../../../shared/BookMove/BookMove';

const bookSchema = z.object({
  moves: z.array(
    z.object({
      san: z.string(),
      white: z.int(),
      draws: z.int(),
      black: z.int(),
    }),
  ),
});

export async function fetchBookMoves(
  position: string,
  signal: AbortSignal,
): Promise<BookMove[]> {
  // Lichess's /lichess games need a token, but its masters games don't.
  const url = new URL('https://explorer.lichess.org/masters');
  url.searchParams.set('fen', position);
  url.searchParams.set('topGames', '0');
  const response = await fetch(url, { signal });
  if (!response.ok) throw new Error(`Opening book: HTTP ${response.status}`);
  return bookSchema.parse(await response.json()).moves;
}
