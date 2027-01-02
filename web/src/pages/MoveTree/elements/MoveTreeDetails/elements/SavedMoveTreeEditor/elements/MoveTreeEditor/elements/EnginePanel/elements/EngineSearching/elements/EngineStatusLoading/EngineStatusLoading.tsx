import { Skeleton } from '../../../../../../../../../../../../../../shared/Skeleton/Skeleton';
import './EngineStatusLoading.css';

export function EngineStatusLoading() {
  return (
    <div
      role="status"
      aria-label="Loading the score"
      className="engine-status-loading"
    >
      <Skeleton className="engine-status-loading-score" />
      <div className="engine-status-loading-progress">
        <Skeleton className="engine-status-loading-depth" />
        <Skeleton className="engine-status-loading-track" />
      </div>
    </div>
  );
}
