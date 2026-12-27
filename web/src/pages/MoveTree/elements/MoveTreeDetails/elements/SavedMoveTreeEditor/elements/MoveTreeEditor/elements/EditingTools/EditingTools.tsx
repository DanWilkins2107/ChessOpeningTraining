import { useId, type RefObject } from 'react';
import { findMoveNode } from '../../../../../../../../../../shared/findMoveNode/findMoveNode';
import type { MoveNode } from '../../../../../../../../../../shared/MoveNode/MoveNode';
import type { MoveTree } from '../../../../../../shared/MoveTree/MoveTree';
import { currentLine } from '../../shared/currentLine/currentLine';
import { deleteCurrentMove } from '../../shared/deleteCurrentMove/deleteCurrentMove';
import type { EditorState } from '../../shared/EditorState/EditorState';
import type { NewTreeDialogControls } from '../../shared/NewTreeDialogControls/NewTreeDialogControls';
import type { SetEditorState } from '../../shared/SetEditorState/SetEditorState';
import { CommentBox } from './elements/CommentBox/CommentBox';
import { DeleteIcon } from './elements/DeleteIcon/DeleteIcon';
import { EditingToolsToggle } from './elements/EditingToolsToggle/EditingToolsToggle';
import { MainLineIcon } from './elements/MainLineIcon/MainLineIcon';
import { makeMainLine } from './elements/makeMainLine/makeMainLine';
import { NewTreeTool } from './elements/NewTreeTool/NewTreeTool';
import { PromoteIcon } from './elements/PromoteIcon/PromoteIcon';
import { promoteMove } from './elements/promoteMove/promoteMove';
import { setMoveComment } from './elements/setMoveComment/setMoveComment';
import { ToolButton } from './shared/ToolButton/ToolButton';
import './EditingTools.css';

type EditingToolsProps = {
  state: EditorState;
  setState: SetEditorState;
  hidden?: boolean;
  open: boolean;
  onToggle: () => void;
  newTreeDialog: NewTreeDialogControls;
  moveTree: MoveTree;
  commentInput?: RefObject<HTMLTextAreaElement | null>;
};

export function EditingTools({
  state,
  setState,
  hidden = false,
  open,
  onToggle,
  newTreeDialog,
  moveTree,
  commentInput,
}: EditingToolsProps) {
  const headingId = useId();
  if (hidden) return null;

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
            <NewTreeTool
              source={{
                name: moveTree.name,
                side: moveTree.side,
                startFen: moveTree.start_fen,
                folderId: moveTree.folder_id,
                moves: tree,
                line,
              }}
              newTreeDialog={newTreeDialog}
            />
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
            startFen={moveTree.start_fen}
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
