import type { Score } from '../../shared/Score/Score';

export const addScores = (total: Score, score: Score): Score => ({
  confidence: total.confidence + score.confidence,
  max: total.max + score.max,
});
