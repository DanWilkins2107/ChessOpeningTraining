import { Button } from '../../../../../../shared/Button/Button';
import { EmptyMoveTreesCard } from '../../../../../../shared/EmptyMoveTreesCard/EmptyMoveTreesCard';

export function EmptyMoveTrees({
  onCreateMoveTree,
  onCreateFolder,
  focusCreateFolder = false,
}: {
  onCreateMoveTree: () => void;
  onCreateFolder: () => void;
  focusCreateFolder?: boolean;
}) {
  return (
    <EmptyMoveTreesCard title="Nothing here yet">
      <Button disabled={false} onClick={onCreateMoveTree}>
        Create move tree
      </Button>
      <Button
        disabled={false}
        variant="secondary"
        onClick={onCreateFolder}
        autoFocus={focusCreateFolder}
      >
        Create folder
      </Button>
    </EmptyMoveTreesCard>
  );
}
