import type { EngineScore } from '../../../../shared/EngineScore/EngineScore';

// About one pawn in a level position.
const FAINTEST_LOSS = 0.1;

// Lichess's curve, from 0 (lost) to 1 (won). A pawn matters less once a side
// is winning.
function winningChance(score: EngineScore) {
  if ('mate' in score) return score.mate > 0 ? 1 : 0;
  return 1 / (1 + Math.exp(-0.00368208 * score.centipawns));
}

export function arrowStrength(best: EngineScore, score: EngineScore) {
  const loss = Math.abs(winningChance(best) - winningChance(score));
  return Math.max(0, 1 - loss / FAINTEST_LOSS);
}
