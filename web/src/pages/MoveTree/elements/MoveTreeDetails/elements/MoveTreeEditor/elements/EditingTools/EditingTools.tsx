import { useId, type ReactNode } from 'react';
import { DeleteIcon } from './elements/DeleteIcon/DeleteIcon';
import { EditingToolsToggle } from './elements/EditingToolsToggle/EditingToolsToggle';
import { MainLineIcon } from './elements/MainLineIcon/MainLineIcon';
import { PromoteIcon } from './elements/PromoteIcon/PromoteIcon';
import { ToolButton } from './elements/ToolButton/ToolButton';
import './EditingTools.css';

type EditingToolsProps = {
  open: boolean;
  onToggle: () => void;
  canMakeMainLine: boolean;
  canPromote: boolean;
  canDelete: boolean;
  onMakeMainLine: () => void;
  onPromote: () => void;
  onDelete: () => void;
  children?: ReactNode;
};

export function EditingTools({
  open,
  onToggle,
  canMakeMainLine,
  canPromote,
  canDelete,
  onMakeMainLine,
  onPromote,
  onDelete,
  children,
}: EditingToolsProps) {
  const headingId = useId();

  return (
    <section className="editing-tools" aria-labelledby={headingId}>
      <h2 id={headingId} className="editing-tools-heading">
        <EditingToolsToggle open={open} onToggle={onToggle} />
      </h2>
      {open && (
        <>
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
              icon={DeleteIcon}
              disabled={!canDelete}
              danger
              onClick={onDelete}
            >
              Delete
            </ToolButton>
          </div>
          {children}
        </>
      )}
    </section>
  );
}
