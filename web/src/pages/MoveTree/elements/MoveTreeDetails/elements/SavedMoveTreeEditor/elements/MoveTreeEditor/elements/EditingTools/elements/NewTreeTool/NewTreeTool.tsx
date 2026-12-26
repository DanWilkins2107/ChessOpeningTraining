import { useState } from 'react';
import { ToolButton } from '../../shared/ToolButton/ToolButton';
import { NewTreeDialog } from './elements/NewTreeDialog/NewTreeDialog';
import { NewTreeIcon } from './elements/NewTreeIcon/NewTreeIcon';
import type { SourceTree } from './shared/SourceTree/SourceTree';

type NewTreeToolProps = {
  source: SourceTree;
  onRemoveLines: (lines: string[][]) => void;
};

export function NewTreeTool({ source, onRemoveLines }: NewTreeToolProps) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <ToolButton
        icon={NewTreeIcon}
        disabled={source.line.length === 0}
        onClick={() => setOpen(true)}
      >
        New tree
      </ToolButton>
      {open && (
        <NewTreeDialog
          source={source}
          onRemoveLines={onRemoveLines}
          onClose={() => setOpen(false)}
        />
      )}
    </>
  );
}
