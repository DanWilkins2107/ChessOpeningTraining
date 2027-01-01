import { Skeleton } from '../../../../../../shared/Skeleton/Skeleton';
import './HomeStatusLoading.css';

export function HomeStatusLoading() {
  return (
    <div role="status" aria-label="Loading today's progress">
      <Skeleton className="home-status-loading" />
    </div>
  );
}
