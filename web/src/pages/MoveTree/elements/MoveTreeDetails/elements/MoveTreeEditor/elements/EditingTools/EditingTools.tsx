import { useId, useState } from 'react';
import { DeleteIcon } from './elements/DeleteIcon/DeleteIcon';
import { EditingToolsToggle } from './elements/EditingToolsToggle/EditingToolsToggle';
import { MainLineIcon } from './elements/MainLineIcon/MainLineIcon';
import { PromoteIcon } from './elements/PromoteIcon/PromoteIcon';
import { ToolButton } from './elements/ToolButton/ToolButton';
import './EditingTools.css';

type EditingToolsProps = { canDelete: boolean; onDelete: () => void };

export function EditingTools({ canDelete, onDelete }: EditingToolsProps) {
  const headingId = useId();
  const [open, setOpen] = useState(false);

  return (
    <section className="editing-tools" aria-labelledby={headingId}>
      <h2 id={headingId} className="editing-tools-heading">
        <EditingToolsToggle open={open} onToggle={() => setOpen(!open)} />
      </h2>
      {open && (
        <div className="editing-tools-buttons">
          <ToolButton icon={MainLineIcon} disabled>
            Make main line
          </ToolButton>
          <ToolButton icon={PromoteIcon} disabled>
            Promote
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
