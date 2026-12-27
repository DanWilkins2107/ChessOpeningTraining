import { ToolButton } from '../../shared/ToolButton/ToolButton';
import { NewTreeDialog } from './elements/NewTreeDialog/NewTreeDialog';
import { NewTreeIcon } from './elements/NewTreeIcon/NewTreeIcon';
import type { NewTree } from '../../../../shared/NewTree/NewTree';
import type { SourceTree } from './shared/SourceTree/SourceTree';

type NewTreeToolProps = { source: SourceTree; newTree: NewTree };

export function NewTreeTool({ source, newTree }: NewTreeToolProps) {
  const { open, onOpenChange, onRemoveLine } = newTree;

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
          onRemoveLine={onRemoveLine}
          onClose={() => onOpenChange(false)}
        />
      )}
    </>
  );
}
