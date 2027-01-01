import type { EngineScore } from '../../../../../../shared/EngineScore/EngineScore';
import { STEEPNESS } from './whiteShare.constants';

export function whiteShare(score: EngineScore): number {
  if ('mate' in score) return score.mate > 0 ? 100 : 0;
  return 100 / (1 + Math.exp(-STEEPNESS * score.centipawns));
}
