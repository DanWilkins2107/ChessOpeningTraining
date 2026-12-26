import type { UciLine } from '../../../../../../shared/UciLine/UciLine';

// Stockfish puts "lowerbound" or "upperbound" after a score it hasn't settled
// on yet. Those lines don't match, so they are left out.
const INFO =
  /^info depth (\d+) .*multipv (\d+) score (cp|mate) (-?\d+) nodes .* pv (.+)$/;

export function parseInfo(message: string): UciLine | null {
  const match = INFO.exec(message);
  if (match === null) return null;
  const [, depth, rank, unit, value, moves] = match;
  return {
    rank: Number(rank),
    depth: Number(depth),
    score:
      unit === 'mate' ? { mate: Number(value) } : { centipawns: Number(value) },
    moves: moves.split(' '),
  };
}
