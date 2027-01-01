import type { EngineScore } from '../../../../../../shared/EngineScore/EngineScore';

// Lichess's curve, from 0 (lost) to 1 (won). A pawn matters less once a side
// is winning.
export function winningChance(score: EngineScore) {
  if ('mate' in score) return score.mate > 0 ? 1 : 0;
  return 1 / (1 + Math.exp(-0.00368208 * score.centipawns));
}
