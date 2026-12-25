import { Chess } from 'chess.ts';

type SettledPosition = Promise<string> & { value: string };

export function linePosition(line: string[]): SettledPosition {
  const chess = new Chess();
  for (const san of line) chess.move(san);
  const fen = chess.fen();
  // The board reads its position with React's `use`. A promise already marked
  // fulfilled is read straight away, so stepping through moves never suspends
  // the board into its loading spinner.
  return Object.assign(Promise.resolve(fen), {
    status: 'fulfilled',
    value: fen,
  });
}
