import { BoardLoading } from '../../../../shared/BoardLoading/BoardLoading';
import { Skeleton } from '../../../../shared/Skeleton/Skeleton';
import { MoveNavButtons } from '../MoveNavButtons/MoveNavButtons';
import { MoveTreeLayout } from '../MoveTreeLayout/MoveTreeLayout';
import { MoveTreePanel } from '../MoveTreePanel/MoveTreePanel';
import './MoveTreeLoading.css';

export function MoveTreeLoading() {
  return (
    <MoveTreeLayout
      fullHeightPanel
      board={
        <>
          <div className="move-tree-loading-title">
            <Skeleton className="move-tree-loading-name" />
          </div>
          <BoardLoading />
          <MoveNavButtons />
        </>
      }
    >
      <MoveTreePanel />
    </MoveTreeLayout>
  );
}
