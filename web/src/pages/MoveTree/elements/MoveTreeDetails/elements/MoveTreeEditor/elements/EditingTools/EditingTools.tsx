import { useId, useState } from 'react';
import { DeleteIcon } from './elements/DeleteIcon/DeleteIcon';
import { EditingToolsToggle } from './elements/EditingToolsToggle/EditingToolsToggle';
import { MainLineIcon } from './elements/MainLineIcon/MainLineIcon';
import { NewTreeIcon } from './elements/NewTreeIcon/NewTreeIcon';
import { PromoteIcon } from './elements/PromoteIcon/PromoteIcon';
import { ToolButton } from './elements/ToolButton/ToolButton';
import './EditingTools.css';

type EditingToolsProps = {
  canMakeMainLine: boolean;
  canPromote: boolean;
  canCreateTree: boolean;
  canDelete: boolean;
  onMakeMainLine: () => void;
  onPromote: () => void;
  onNewTree: () => void;
  onDelete: () => void;
};

export function EditingTools({
  canMakeMainLine,
  canPromote,
  canCreateTree,
  canDelete,
  onMakeMainLine,
  onPromote,
  onNewTree,
  onDelete,
}: EditingToolsProps) {
  const headingId = useId();
  const [open, setOpen] = useState(false);

  return (
    <section className="editing-tools" aria-labelledby={headingId}>
      <h2 id={headingId} className="editing-tools-heading">
        <EditingToolsToggle open={open} onToggle={() => setOpen(!open)} />
      </h2>
      {open && (
        <div className="editing-tools-buttons">
          <ToolButton
            icon={MainLineIcon}
            disabled={!canMakeMainLine}
            onClick={onMakeMainLine}
          >
            Make main line
          </ToolButton>
          <ToolButton
            icon={PromoteIcon}
            disabled={!canPromote}
            onClick={onPromote}
          >
            Promote
          </ToolButton>
          <ToolButton
            icon={NewTreeIcon}
            disabled={!canCreateTree}
            onClick={onNewTree}
          >
            New tree
          </ToolButton>
          <ToolButton
            icon={DeleteIcon}
            disabled={!canDelete}
            danger
            onClick={onDelete}
          >
            Delete
          </ToolButton>
        </div>
      )}
    </section>
  );
}
