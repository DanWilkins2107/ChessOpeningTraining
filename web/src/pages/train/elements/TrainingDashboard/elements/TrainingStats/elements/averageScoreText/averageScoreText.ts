import type { TrainingHistory } from '../../../../shared/TrainingHistory/TrainingHistory';
import { finishedScores } from '../../shared/finishedScores/finishedScores';
import { sum } from '../../shared/sum/sum';

export function averageScoreText(history: TrainingHistory) {
  const finished = finishedScores(history);
  if (finished.length === 0) return '–';
  return `${Math.round(sum(finished) / finished.length)}%`;
}
