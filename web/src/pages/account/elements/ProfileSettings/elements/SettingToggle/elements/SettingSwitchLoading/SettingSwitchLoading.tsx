import { Skeleton } from '../../../../../../../../shared/Skeleton/Skeleton';
import './SettingSwitchLoading.css';

export function SettingSwitchLoading() {
  return (
    <span role="status" aria-label="Loading your setting">
      <Skeleton className="setting-placeholder" />
    </span>
  );
}
