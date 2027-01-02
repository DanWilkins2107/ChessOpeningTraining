import type { TrainingHistory } from '../../shared/TrainingHistory/TrainingHistory';
import { averageScoreText } from './elements/averageScoreText/averageScoreText';
import { finishedScores } from './shared/finishedScores/finishedScores';
import { sum } from './shared/sum/sum';

export const STATS: {
  label: string;
  value: (history: TrainingHistory) => string | number;
}[] = [
  { label: 'Moves trained', value: ({ moves }) => sum(moves) },
  {
    label: 'Move accuracy',
    value: ({ accuracy }) => (accuracy === null ? '–' : `${accuracy}%`),
  },
  {
    label: 'Training streak',
    value: ({ streakDays }) =>
      streakDays === 1 ? '1 day' : `${streakDays} days`,
  },
  { label: 'Average score', value: averageScoreText },
  {
    label: 'Tests completed',
    value: (history) => finishedScores(history).length,
  },
];
