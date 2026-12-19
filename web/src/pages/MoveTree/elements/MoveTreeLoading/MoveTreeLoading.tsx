import { MoveTreeLayout } from '../MoveTreeLayout/MoveTreeLayout';
import { MoveTreePanel } from '../MoveTreePanel/MoveTreePanel';

export function MoveTreeLoading() {
  return (
    <MoveTreeLayout fullHeightPanel>
      <MoveTreePanel />
    </MoveTreeLayout>
  );
}
