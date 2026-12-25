import { Chess } from 'chess.ts';

type SettledPosition = Promise<string> & { value: string };

// The board reads its position with React's `use`. A promise already marked
// fulfilled is read straight away, so stepping through moves never suspends
// the board into its loading spinner. It also carries the FEN as value, for
// anything that needs the position without React.
export function linePosition(
  line: string[],
  startFen?: string,
): SettledPosition {
  const chess = new Chess(startFen);
  for (const san of line) chess.move(san);
  const fen = chess.fen();
  return Object.assign(Promise.resolve(fen), {
    status: 'fulfilled',
    value: fen,
  });
}
