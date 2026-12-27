import type { EngineScore } from '../../../../../../shared/EngineScore/EngineScore';

const STEEPNESS = 0.004;

export function whiteShare(score: EngineScore): number {
  if ('mate' in score) return score.mate > 0 ? 100 : 0;
  return 100 / (1 + Math.exp(-STEEPNESS * score.centipawns));
}
