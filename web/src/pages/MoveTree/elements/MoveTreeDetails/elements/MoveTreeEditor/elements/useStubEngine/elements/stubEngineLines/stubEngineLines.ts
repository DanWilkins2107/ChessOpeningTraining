import { Chess } from 'chess.ts';
import type { EngineLine } from '../../../../shared/EngineLine/EngineLine';

const LINE_LENGTH = 12;

// Placeholder analysis until Stockfish is in: legal moves with made-up scores,
// always the same for the same position.
export function stubEngineLines(fen: string, count: number): EngineLine[] {
  const seed = [...fen].reduce((sum, char) => sum + char.charCodeAt(0), 0);
  const chess = new Chess(fen);
  const lead = (seed % 120) - 40;
  const side = chess.turn() === 'w' ? 1 : -1;

  return rotated(chess.moves(), seed)
    .slice(0, count)
    .map((san, index) => ({
      score: { centipawns: side * (lead - index * 18) },
      moves: lineFrom(fen, san, seed),
    }));
}

const rotated = (moves: string[], by: number) =>
  moves.map((_, index) => moves[(index + by) % moves.length]);

function lineFrom(fen: string, first: string, seed: number): string[] {
  const chess = new Chess(fen);
  const line: string[] = [];
  let san: string | undefined = first;
  while (san !== undefined && line.length < LINE_LENGTH) {
    chess.move(san);
    line.push(san);
    san = rotated(chess.moves(), seed + line.length)[0];
  }
  return line;
}
