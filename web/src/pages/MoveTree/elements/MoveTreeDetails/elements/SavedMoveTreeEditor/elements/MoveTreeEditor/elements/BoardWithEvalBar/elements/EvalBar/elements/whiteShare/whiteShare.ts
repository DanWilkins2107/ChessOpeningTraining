import type { EngineScore } from '../../../../../../shared/EngineScore/EngineScore';

const STEEPNESS = 0.004;

// How much of the eval bar is white, as a percentage. It flattens out as the
// lead grows, so small leads in close positions still show.
export function whiteShare(score: EngineScore): number {
  if ('mate' in score) return score.mate > 0 ? 100 : 0;
  return 100 / (1 + Math.exp(-STEEPNESS * score.centipawns));
}
