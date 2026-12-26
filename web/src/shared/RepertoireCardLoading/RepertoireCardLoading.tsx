import { RepertoireCard } from '../RepertoireCard/RepertoireCard';
import { Skeleton } from '../Skeleton/Skeleton';
import './RepertoireCardLoading.css';

const PLACEHOLDER_ROWS = 3;

export function RepertoireCardLoading() {
  return (
    <div role="status" aria-label="Loading repertoire">
      <RepertoireCard>
        {Array.from({ length: PLACEHOLDER_ROWS }, (_, row) => (
          <div key={row} className="repertoire-card-loading-row">
            <Skeleton className="repertoire-card-loading-tile" />
            <Skeleton className="repertoire-card-loading-name" />
          </div>
        ))}
      </RepertoireCard>
    </div>
  );
}
