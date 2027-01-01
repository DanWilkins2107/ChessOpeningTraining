import { Chess } from 'chess.ts';
import { settledPosition } from '../../../../shared/settledPosition/settledPosition';

type PatternOptions = {
  name: string;
  text: string;
  fen: string;
  moves: string[];
  attackedSquares: string[];
  pause?: { afterMoves: number; attackedSquares: string[] };
};

export type Pattern = ReturnType<typeof pattern>;

export function pattern({
  name,
  text,
  fen,
  moves,
  attackedSquares,
  pause,
}: PatternOptions) {
  const chess = new Chess(fen);
  const positions = [settledPosition(fen)];
  const destinations: string[] = [];
  for (const san of moves) {
    const move = chess.move(san);
    if (!move) throw new Error(`Invalid move ${san} in ${name}`);
    destinations.push(move.to);
    positions.push(settledPosition(chess.fen()));
  }
  return {
    name,
    text,
    positions,
    movedTo: destinations[destinations.length - 1],
    attackedSquares,
    pause: pause && { ...pause, movedTo: destinations[pause.afterMoves - 1] },
  };
}
