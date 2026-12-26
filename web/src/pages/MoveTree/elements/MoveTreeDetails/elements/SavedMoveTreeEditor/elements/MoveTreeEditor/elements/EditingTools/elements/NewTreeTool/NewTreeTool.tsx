import { useState } from 'react';
import { ToolButton } from '../../shared/ToolButton/ToolButton';
import { NewTreeDialog } from './elements/NewTreeDialog/NewTreeDialog';
import { NewTreeIcon } from './elements/NewTreeIcon/NewTreeIcon';
import type { SourceTree } from './shared/SourceTree/SourceTree';

type NewTreeToolProps = {
  source: SourceTree;
  onRemoveLine: (from: string[]) => void;
};

export function NewTreeTool({ source, onRemoveLine }: NewTreeToolProps) {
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
          onRemoveLine={onRemoveLine}
          onClose={() => setOpen(false)}
        />
      )}
    </>
  );
}
