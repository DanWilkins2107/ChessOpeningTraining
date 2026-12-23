import type { EngineScore } from '../EngineScore/EngineScore';

export const isWhiteAhead = (score: EngineScore) =>
  'mate' in score ? score.mate > 0 : score.centipawns >= 0;
