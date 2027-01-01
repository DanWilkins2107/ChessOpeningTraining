import type { EngineScore } from '../../../../shared/EngineScore/EngineScore';

export type UciLine = {
  rank: number;
  depth: number;
  score: EngineScore;
  moves: string[];
};
