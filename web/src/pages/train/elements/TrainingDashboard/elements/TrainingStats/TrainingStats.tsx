import { Skeleton } from '../../../../../../shared/Skeleton/Skeleton';
import type { TrainingHistory } from '../../shared/TrainingHistory/TrainingHistory';
import './TrainingStats.css';

const sum = (values: number[]) => values.reduce((a, b) => a + b, 0);

const finishedScores = ({ scores }: TrainingHistory) =>
  scores.filter((score) => score !== null);

function averageScoreText(history: TrainingHistory) {
  const finished = finishedScores(history);
  if (finished.length === 0) return '–';
  return `${Math.round(sum(finished) / finished.length)}%`;
}

const STATS: {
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

type TrainingStatsProps = {
  // null: still loading.
  history: TrainingHistory | null;
};

export function TrainingStats({ history }: TrainingStatsProps) {
  return (
    <dl className="training-stats">
      {STATS.map(({ label, value }) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>
            {history ? (
              value(history)
            ) : (
              <Skeleton className="training-stats-loading" />
            )}
          </dd>
        </div>
      ))}
    </dl>
  );
}
