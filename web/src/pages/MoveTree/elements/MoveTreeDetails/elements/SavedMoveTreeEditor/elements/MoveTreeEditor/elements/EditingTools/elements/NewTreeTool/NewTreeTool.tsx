import { useState } from 'react';
import { ToolButton } from '../../shared/ToolButton/ToolButton';
import { NewTreeDialog } from './elements/NewTreeDialog/NewTreeDialog';
import { NewTreeIcon } from './elements/NewTreeIcon/NewTreeIcon';
import type { SourceTree } from './shared/SourceTree/SourceTree';

type NewTreeToolProps = {
  source: SourceTree;
  onClosedAfterCreating: () => void;
};

export function NewTreeTool({
  source,
  onClosedAfterCreating,
}: NewTreeToolProps) {
  const [open, setOpen] = useState(false);

  const closeDialog = (created: boolean) => {
    setOpen(false);
    if (created) onClosedAfterCreating();
  };

  return (
    <>
      <ToolButton
        icon={NewTreeIcon}
        disabled={source.line.length === 0}
        onClick={() => setOpen(true)}
      >
        New tree
      </ToolButton>
      {open && <NewTreeDialog source={source} onClose={closeDialog} />}
    </>
  );
}
