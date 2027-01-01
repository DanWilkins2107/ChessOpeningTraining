import { Chess } from 'chess.ts';
import { settledPosition } from '../../../../shared/settledPosition/settledPosition';

export type Pattern = ReturnType<typeof pattern>;

export function pattern(
  name: string,
  text: string,
  fen: string,
  moves: string | string[],
  movedTo: string,
  attackedSquares: string[],
  pause?: { move: number; attackedSquares: string[] },
) {
  const chess = new Chess(fen);
  const positions = [settledPosition(fen)];
  let highlight;
  for (const san of typeof moves === 'string' ? [moves] : moves) {
    const move = chess.move(san);
    if (!move) throw new Error(`Invalid move ${san} in ${name}`);
    if (positions.length === pause?.move) {
      highlight = { ...pause, movedTo: move.to };
    }
    positions.push(settledPosition(chess.fen()));
  }
  return { name, text, positions, movedTo, attackedSquares, highlight };
}
