import type { EngineScore } from '../../../../shared/EngineScore/EngineScore';

// A line as Stockfish reports it.
export type UciLine = {
  // 1 is the best line.
  rank: number;
  depth: number;
  // From the side of whoever is to move.
  score: EngineScore;
  // Such as "e2e4" or "e7e8q".
  moves: string[];
};
