import { Chess } from 'chess.ts';

// The board reads its position with React's `use`. A promise already marked
// fulfilled is read straight away, so stepping through moves never suspends
// the board into its loading spinner.
export function linePosition(line: string[]): Promise<string> {
  const chess = new Chess();
  for (const san of line) chess.move(san);
  const fen = chess.fen();
  return Object.assign(Promise.resolve(fen), {
    status: 'fulfilled',
    value: fen,
  });
}
