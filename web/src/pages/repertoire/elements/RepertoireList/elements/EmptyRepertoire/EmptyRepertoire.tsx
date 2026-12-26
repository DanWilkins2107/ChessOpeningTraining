import { Button } from '../../../../../../shared/Button/Button';
import { EmptyRepertoireCard } from '../../../../../../shared/EmptyRepertoireCard/EmptyRepertoireCard';

export function EmptyRepertoire({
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
    <EmptyRepertoireCard title="Nothing here yet">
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
    </EmptyRepertoireCard>
  );
}
