import { Skeleton } from '../../../../../../shared/Skeleton/Skeleton';
import './TrainingStats.css';

type Training = {
  moves: number[];
  // null: no moves trained.
  accuracy: number | null;
  streakDays: number;
  // null: no test finished that day.
  scores: (number | null)[];
};

const LABELS = [
  'Moves trained',
  'Move accuracy',
  'Training streak',
  'Average score',
  'Tests completed',
];

const sum = (values: number[]) => values.reduce((a, b) => a + b, 0);

// In the same order as their labels.
function statValues({ moves, accuracy, streakDays, scores }: Training) {
  const finished = scores.filter((score) => score !== null);
  return [
    sum(moves),
    accuracy === null ? '–' : `${accuracy}%`,
    streakDays === 1 ? '1 day' : `${streakDays} days`,
    finished.length === 0
      ? '–'
      : `${Math.round(sum(finished) / finished.length)}%`,
    finished.length,
  ];
}

type TrainingStatsProps = {
  // null: still loading.
  training: Training | null;
};

export function TrainingStats({ training }: TrainingStatsProps) {
  const values = training && statValues(training);
  return (
    <dl className="training-stats">
      {LABELS.map((label, i) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>
            {values ? (
              values[i]
            ) : (
              <Skeleton className="training-stats-loading" />
            )}
          </dd>
        </div>
      ))}
    </dl>
  );
}
