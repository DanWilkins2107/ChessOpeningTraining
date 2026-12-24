import { MoveTreeLayout } from '../../shared/MoveTreeLayout/MoveTreeLayout';
import { MoveTreePanel } from '../../shared/MoveTreePanel/MoveTreePanel';

export function MoveTreeLoading() {
  return (
    <MoveTreeLayout fullHeightPanel>
      <MoveTreePanel />
    </MoveTreeLayout>
  );
}
