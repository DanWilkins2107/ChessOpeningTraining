import { MoveTreesCard } from '../MoveTreesCard/MoveTreesCard';
import { Skeleton } from '../Skeleton/Skeleton';
import { PLACEHOLDER_ROWS } from './MoveTreesCardLoading.constants';
import './MoveTreesCardLoading.css';

export function MoveTreesCardLoading() {
  return (
    <div role="status" aria-label="Loading move trees">
      <MoveTreesCard>
        {Array.from({ length: PLACEHOLDER_ROWS }, (_, row) => (
          <div key={row} className="move-trees-card-loading-row">
            <Skeleton className="move-trees-card-loading-tile" />
            <Skeleton className="move-trees-card-loading-name" />
          </div>
        ))}
      </MoveTreesCard>
    </div>
  );
}
