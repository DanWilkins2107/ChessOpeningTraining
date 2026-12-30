import { Chess, type PartialMove } from 'chess.ts';

export const sanFor = (
  startFen: string,
  moves: string[],
  move: PartialMove,
) => {
  const chess = new Chess(startFen);
  for (const san of moves) chess.move(san);
  // The board only hands over legal moves.
  return chess.move(move)!.san;
};
