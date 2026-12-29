import { Chess } from 'chess.ts';
import { settledPosition } from '../settledPosition/settledPosition';

export function linePosition(line: string[], startFen?: string) {
  const chess = new Chess(startFen);
  for (const san of line) chess.move(san);
  return settledPosition(chess.fen());
}
