import type { EngineScore } from '../../../../shared/EngineScore/EngineScore';
import { FAINTEST_LOSS } from './arrowStrength.constants';
import { winningChance } from './elements/winningChance/winningChance';

export function arrowStrength(best: EngineScore, score: EngineScore) {
  const loss = Math.abs(winningChance(best) - winningChance(score));
  return Math.max(0, 1 - loss / FAINTEST_LOSS);
}
