import { useState } from 'react';
import { ToolButton } from '../../shared/ToolButton/ToolButton';
import { NewTreeDialog } from './elements/NewTreeDialog/NewTreeDialog';
import { NewTreeIcon } from './elements/NewTreeIcon/NewTreeIcon';
import type { SourceTree } from './shared/SourceTree/SourceTree';

type NewTreeToolProps = {
  source: SourceTree;
  /** Called once a tree has been created and its dialog has shut. */
  onCreated: () => void;
};

export function NewTreeTool({ source, onCreated }: NewTreeToolProps) {
  const [open, setOpen] = useState(false);

  const closeDialog = (created: boolean) => {
    setOpen(false);
    if (created) onCreated();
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
