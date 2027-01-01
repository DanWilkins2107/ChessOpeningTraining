import { Skeleton } from '../../../../../../shared/Skeleton/Skeleton';
import type { TrainingHistory } from '../../shared/TrainingHistory/TrainingHistory';
import { STATS } from './TrainingStats.constants';
import './TrainingStats.css';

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
