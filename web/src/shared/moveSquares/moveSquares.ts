import { Chess } from 'chess.ts';

type MoveSquares = { from: string; to: string };

export function moveSquares(fen: string, san: string): MoveSquares | undefined {
  const move = new Chess(fen).move(san);
  return move ? { from: move.from, to: move.to } : undefined;
}
