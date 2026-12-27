import { Skeleton } from '../../../../shared/Skeleton/Skeleton';
import './TrainingLoading.css';

export function TrainingLoading() {
  return (
    <div
      role="status"
      aria-label="Loading training"
      className="training-loading"
    >
      <Skeleton className="training-loading-card" />
      <Skeleton className="training-loading-card" />
    </div>
  );
}
