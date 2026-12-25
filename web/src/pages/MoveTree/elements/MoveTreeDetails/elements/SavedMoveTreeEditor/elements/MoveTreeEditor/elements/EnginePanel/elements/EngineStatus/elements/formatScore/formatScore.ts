import type { EngineScore } from '../../../../../../shared/EngineScore/EngineScore';

export function formatScore(score: EngineScore): string {
  if ('mate' in score) {
    return `${score.mate > 0 ? '' : '-'}M${Math.abs(score.mate)}`;
  }
  const pawns = (score.centipawns / 100).toFixed(2);
  return score.centipawns > 0 ? `+${pawns}` : pawns;
}
