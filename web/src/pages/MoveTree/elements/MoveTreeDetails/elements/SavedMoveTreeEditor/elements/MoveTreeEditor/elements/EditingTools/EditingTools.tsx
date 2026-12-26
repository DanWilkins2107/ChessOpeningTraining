import { useId, type RefObject } from 'react';
import { findMoveNode } from '../../../../../../../../../../shared/findMoveNode/findMoveNode';
import type { MoveNode } from '../../../../../../../../../../shared/MoveNode/MoveNode';
import { currentLine } from '../../shared/currentLine/currentLine';
import type { EditorState } from '../../shared/EditorState/EditorState';
import type { SetEditorState } from '../../shared/SetEditorState/SetEditorState';
import { CommentBox } from './elements/CommentBox/CommentBox';
import { deleteCurrentMove } from './elements/deleteCurrentMove/deleteCurrentMove';
import { DeleteIcon } from './elements/DeleteIcon/DeleteIcon';
import { EditingToolsToggle } from './elements/EditingToolsToggle/EditingToolsToggle';
import { MainLineIcon } from './elements/MainLineIcon/MainLineIcon';
import { makeMainLine } from './elements/makeMainLine/makeMainLine';
import { PromoteIcon } from './elements/PromoteIcon/PromoteIcon';
import { promoteMove } from './elements/promoteMove/promoteMove';
import { setMoveComment } from './elements/setMoveComment/setMoveComment';
import { ToolButton } from './elements/ToolButton/ToolButton';
import './EditingTools.css';

type EditingToolsProps = {
  state: EditorState;
  setState: SetEditorState;
  locked?: boolean;
  open: boolean;
  onToggle: () => void;
  commentInput?: RefObject<HTMLTextAreaElement | null>;
};

export function EditingTools({
  state,
  setState,
  locked = false,
  open,
  onToggle,
  commentInput,
}: EditingToolsProps) {
  const headingId = useId();
  if (locked) return null;

  const { tree, ply } = state;
  const line = currentLine(state);

  const changeTree = (
    change: (tree: MoveNode[], line: string[]) => MoveNode[],
  ) =>
    setState((current) => ({
      ...current,
      tree: change(current.tree, currentLine(current)),
    }));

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
              disabled={makeMainLine(tree, line) === tree}
              onClick={() => changeTree(makeMainLine)}
            >
              Make main line
            </ToolButton>
            <ToolButton
              icon={PromoteIcon}
              disabled={promoteMove(tree, line) === tree}
              onClick={() => changeTree(promoteMove)}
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
          <CommentBox
            key={line.join(' ')}
            line={line}
            comment={findMoveNode(tree, line)?.comment ?? ''}
            onComment={(text) =>
              changeTree((moves, to) => setMoveComment(moves, to, text))
            }
            inputRef={commentInput}
          />
        </>
      )}
    </section>
  );
}
