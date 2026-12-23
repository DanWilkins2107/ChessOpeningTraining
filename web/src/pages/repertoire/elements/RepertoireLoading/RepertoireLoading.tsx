import { Skeleton } from '../../../../shared/Skeleton/Skeleton';
import { RepertoireCard } from '../RepertoireCard/RepertoireCard';
import { RepertoireHeader } from '../RepertoireHeader/RepertoireHeader';
import './RepertoireLoading.css';

const PLACEHOLDER_ROWS = 3;

export function RepertoireLoading() {
  return (
    <>
      <RepertoireHeader />
      <div role="status" aria-label="Loading repertoire">
        <RepertoireCard>
          {Array.from({ length: PLACEHOLDER_ROWS }, (_, row) => (
            <div key={row} className="repertoire-loading-row">
              <Skeleton className="repertoire-loading-tile" />
              <Skeleton className="repertoire-loading-name" />
            </div>
          ))}
        </RepertoireCard>
      </div>
    </>
  );
}
