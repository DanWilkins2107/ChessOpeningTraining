import { MoveTreeLayout } from '../MoveTreeLayout/MoveTreeLayout';
import { MoveTreePanel } from '../MoveTreePanel/MoveTreePanel';

// The panel shows while the move tree loads, so it doesn't pop in once it has.
export function MoveTreeLoading() {
  return (
    <MoveTreeLayout fullHeightPanel>
      <MoveTreePanel />
    </MoveTreeLayout>
  );
}
