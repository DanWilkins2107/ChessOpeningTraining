import { Button } from '../../../../../../shared/Button/Button';
import { EmptyMoveTreesCard } from '../../../../../../shared/EmptyMoveTreesCard/EmptyMoveTreesCard';

export function EmptyMoveTrees({
  onCreateMoveTree,
  onCreateFolder,
  focusCreateMoveTree = false,
  focusCreateFolder = false,
}: {
  onCreateMoveTree: () => void;
  onCreateFolder: () => void;
  focusCreateMoveTree?: boolean;
  focusCreateFolder?: boolean;
}) {
  return (
    <EmptyMoveTreesCard title="Nothing here yet">
      <Button
        disabled={false}
        onClick={onCreateMoveTree}
        autoFocus={focusCreateMoveTree}
      >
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
