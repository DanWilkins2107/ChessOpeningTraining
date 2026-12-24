import type { EngineScore } from '../../../../../../shared/EngineScore/EngineScore';

// "+0.34" and "-1.20" in pawns, "M3" and "-M3" for mate.
export function formatScore(score: EngineScore): string {
  if ('mate' in score) {
    return `${score.mate > 0 ? '' : '-'}M${Math.abs(score.mate)}`;
  }
  const pawns = (score.centipawns / 100).toFixed(2);
  return score.centipawns > 0 ? `+${pawns}` : pawns;
}
