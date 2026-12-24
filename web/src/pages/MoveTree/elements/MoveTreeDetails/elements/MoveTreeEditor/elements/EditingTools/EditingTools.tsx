import { useId, useState } from 'react';
import { currentLine } from '../../shared/currentLine/currentLine';
import type { EditorState } from '../../shared/EditorState/EditorState';
import type { SetEditorState } from '../../shared/SetEditorState/SetEditorState';
import { deleteCurrentMove } from './elements/deleteCurrentMove/deleteCurrentMove';
import { DeleteIcon } from './elements/DeleteIcon/DeleteIcon';
import { EditingToolsToggle } from './elements/EditingToolsToggle/EditingToolsToggle';
import { MainLineIcon } from './elements/MainLineIcon/MainLineIcon';
import { makeMainLine } from './elements/makeMainLine/makeMainLine';
import { PromoteIcon } from './elements/PromoteIcon/PromoteIcon';
import { promoteMove } from './elements/promoteMove/promoteMove';
import { ToolButton } from './elements/ToolButton/ToolButton';
import './EditingTools.css';

type EditingToolsProps = { state: EditorState; setState: SetEditorState };

export function EditingTools({ state, setState }: EditingToolsProps) {
  const headingId = useId();
  const [open, setOpen] = useState(false);
  const { tree, ply } = state;
  const line = currentLine(state);

  const reorder = (reorderTree: typeof makeMainLine) =>
    setState((current) => ({
      ...current,
      tree: reorderTree(current.tree, currentLine(current)),
    }));

  return (
    <section className="editing-tools" aria-labelledby={headingId}>
      <h2 id={headingId} className="editing-tools-heading">
        <EditingToolsToggle open={open} onToggle={() => setOpen(!open)} />
      </h2>
      {open && (
        <div className="editing-tools-buttons">
          <ToolButton
            icon={MainLineIcon}
            disabled={makeMainLine(tree, line) === tree}
            onClick={() => reorder(makeMainLine)}
          >
            Make main line
          </ToolButton>
          <ToolButton
            icon={PromoteIcon}
            disabled={promoteMove(tree, line) === tree}
            onClick={() => reorder(promoteMove)}
          >
            Promote
          </ToolButton>
          <ToolButton
            icon={DeleteIcon}
            disabled={ply === 0}
            danger
            onClick={() => setState(deleteCurrentMove)}
          >
            Delete
          </ToolButton>
        </div>
      )}
    </section>
  );
}
