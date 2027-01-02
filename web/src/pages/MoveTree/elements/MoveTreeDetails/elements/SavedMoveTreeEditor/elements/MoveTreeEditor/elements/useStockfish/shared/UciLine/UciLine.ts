import type { EngineScore } from '../../../../shared/EngineScore/EngineScore';

export type UciLine = {
  rank: number;
  depth: number;
  sideToMoveScore: EngineScore;
  moves: string[];
};
