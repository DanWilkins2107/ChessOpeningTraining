import { vi } from 'vitest';
import type { MockInstance } from 'vitest';

type Reply = () => Response | Promise<Response>;

export const bookReply =
  (...moves: [san: string, white: number, draws: number, black: number][]) =>
  () =>
    Response.json({
      moves: moves.map(([san, white, draws, black]) => ({
        san,
        white,
        draws,
        black,
      })),
    });

// Answers each book request by the board part of its position. Tests restore it
// with vi.restoreAllMocks.
export function stubLichessBook(
  replyTo: (board: string) => Reply,
): MockInstance<typeof fetch> {
  // mock-reason: Lichess is a live third party. Its data changes, it limits
  // how often it's asked, and it can't be made to fail or stall on demand.
  return vi.spyOn(window, 'fetch').mockImplementation(async (input) => {
    const { searchParams } = new URL(String(input));
    return replyTo(searchParams.get('fen')!.split(' ')[0]!)();
  });
}
