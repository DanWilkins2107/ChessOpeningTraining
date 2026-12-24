import { useMemo, useReducer, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { findMoveNode } from '../../../../../../shared/findMoveNode/findMoveNode';
import type { MoveNode } from '../../../../../../shared/MoveNode/MoveNode';
import { Board } from '../../../../../../elements/Board/Board';
import { EditingTools } from './elements/EditingTools/EditingTools';
import { MoveList } from './elements/MoveList/MoveList';
import { MoveNav } from './elements/MoveNav/MoveNav';
import { MoveTreeLayout } from '../../../../shared/MoveTreeLayout/MoveTreeLayout';
import { MoveTreePanel } from '../../../../shared/MoveTreePanel/MoveTreePanel';
import { editorReducer } from './elements/editorReducer/editorReducer';
import { linePosition } from './elements/linePosition/linePosition';
import type { Side } from '../../../../../../shared/Side/Side';
import './MoveTreeEditor.css';

type MoveTreeEditorProps = {
  name: string;
  side: Side;
  initialTree?: MoveNode[];
};

export function MoveTreeEditor({
  name,
  side,
  initialTree = [],
}: MoveTreeEditorProps) {
  const [state, dispatch] = useReducer(editorReducer, {
    tree: initialTree,
    path: [],
    ply: 0,
  });
  const line = useMemo(
    () => state.path.slice(0, state.ply),
    [state.path, state.ply],
  );
  const position = useMemo(() => linePosition(line), [line]);

  const [toolsOpen, setToolsOpen] = useState(false);
  const commentRef = useRef<HTMLTextAreaElement>(null);

  const editComment = (to: string[]) => {
    flushSync(() => {
      dispatch({ type: 'jump', line: to });
      setToolsOpen(true);
    });
    const input = commentRef.current;
    input?.focus();
    input?.setSelectionRange(input.value.length, input.value.length);
  };

  return (
    <MoveTreeLayout
      fullHeightPanel
      board={
        <div className="move-tree-editor-board">
          <h1 className="move-tree-editor-title">{name}</h1>
          <Board
            position={position}
            orientation={side}
            animatePieces
            showMoveHints
            onMove={(move) => dispatch({ type: 'play', move })}
          />
          <MoveNav
            canBack={state.ply > 0}
            canForward={editorReducer(state, { type: 'forward' }) !== state}
            onToStart={() => dispatch({ type: 'toStart' })}
            onBack={() => dispatch({ type: 'back' })}
            onForward={() => dispatch({ type: 'forward' })}
            onToEnd={() => dispatch({ type: 'toEnd' })}
          />
        </div>
      }
    >
      <MoveTreePanel
        moves={
          state.tree.length > 0 ? (
            <>
              <EditingTools
                open={toolsOpen}
                onToggle={() => setToolsOpen(!toolsOpen)}
                line={line}
                comment={findMoveNode(state.tree, line)?.comment ?? ''}
                onComment={(text) => dispatch({ type: 'comment', text })}
                commentRef={commentRef}
              />
              <MoveList
                tree={state.tree}
                current={line}
                onJump={(to) => dispatch({ type: 'jump', line: to })}
                onEditComment={editComment}
              />
            </>
          ) : undefined
        }
      />
    </MoveTreeLayout>
  );
}
