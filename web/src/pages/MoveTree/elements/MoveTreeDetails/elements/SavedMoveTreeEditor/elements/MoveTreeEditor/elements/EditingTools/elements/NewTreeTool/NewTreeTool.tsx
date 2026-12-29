import { ToolButton } from '../../shared/ToolButton/ToolButton';
import { NewTreeDialog } from './elements/NewTreeDialog/NewTreeDialog';
import { NewTreeIcon } from './elements/NewTreeIcon/NewTreeIcon';
import type { NewTreeDialogControls } from '../../../../shared/NewTreeDialogControls/NewTreeDialogControls';
import type { SourceTree } from './shared/SourceTree/SourceTree';

type NewTreeToolProps = {
  source: SourceTree;
  newTreeDialog: NewTreeDialogControls;
  onClosedAfterCreating: () => void;
};

export function NewTreeTool({
  source,
  newTreeDialog,
  onClosedAfterCreating,
}: NewTreeToolProps) {
  const { open, onOpenChange, onRemoveFromLastMoveOf } = newTreeDialog;

  const closeDialog = (created: boolean) => {
    onOpenChange(false);
    if (created) onClosedAfterCreating();
  };

  return (
    <>
      <ToolButton
        icon={NewTreeIcon}
        disabled={source.line.length === 0}
        onClick={() => onOpenChange(true)}
      >
        New tree
      </ToolButton>
      {open && (
        <NewTreeDialog
          source={source}
          onRemoveFromLastMoveOf={onRemoveFromLastMoveOf}
          onClose={closeDialog}
        />
      )}
    </>
  );
}
