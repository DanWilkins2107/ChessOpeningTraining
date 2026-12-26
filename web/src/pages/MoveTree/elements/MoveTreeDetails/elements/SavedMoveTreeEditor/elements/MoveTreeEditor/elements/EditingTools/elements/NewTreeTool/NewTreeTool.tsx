import { useState } from 'react';
import { ToolButton } from '../../shared/ToolButton/ToolButton';
import { NewTreeDialog } from './elements/NewTreeDialog/NewTreeDialog';
import { NewTreeIcon } from './elements/NewTreeIcon/NewTreeIcon';
import type { SourceTree } from './shared/SourceTree/SourceTree';

export function NewTreeTool({ source }: { source: SourceTree }) {
  // Kept from when the dialog opened, as an undone save can change the line.
  const [openedFrom, setOpenedFrom] = useState<SourceTree>();

  return (
    <>
      <ToolButton
        icon={NewTreeIcon}
        disabled={source.line.length === 0}
        onClick={() => setOpenedFrom(source)}
      >
        New tree
      </ToolButton>
      {openedFrom && (
        <NewTreeDialog
          source={openedFrom}
          onClose={() => setOpenedFrom(undefined)}
        />
      )}
    </>
  );
}
