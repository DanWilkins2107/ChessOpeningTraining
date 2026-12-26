import { useMemo, useReducer, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { Board } from '../../../../../../../../elements/Board/Board';
import { BookPanel } from './elements/BookPanel/BookPanel';
import { EnginePanel } from './elements/EnginePanel/EnginePanel';
import { EvalBar } from './elements/EvalBar/EvalBar';
import { EditingTools } from './elements/EditingTools/EditingTools';
import { MoveList } from './elements/MoveList/MoveList';
import { MoveNav } from './elements/MoveNav/MoveNav';
import { MoveTreeLayout } from '../../../../../../shared/MoveTreeLayout/MoveTreeLayout';
import { MoveTreePanel } from '../../../../../../shared/MoveTreePanel/MoveTreePanel';
import { MoveTreeTitle } from './elements/MoveTreeTitle/MoveTreeTitle';
import { editorReducer } from './elements/editorReducer/editorReducer';
import { findMoveNode } from '../../../../../../../../shared/findMoveNode/findMoveNode';
import { linePosition } from '../../../../../../../../shared/linePosition/linePosition';
import { useStubEngine } from './elements/useStubEngine/useStubEngine';
import type { Side } from '../../../../../../../../shared/Side/Side';
import './MoveTreeEditor.css';

type MoveTreeEditorProps = {
  id: string;
  name: string;
  side: Side;
  refetch: () => Promise<unknown>;
};

export function MoveTreeEditor({
  id,
  name,
  side,
  refetch,
}: MoveTreeEditorProps) {
  const [state, dispatch] = useReducer(editorReducer, {
    tree: [],
    path: [],
    ply: 0,
  });
  const line = useMemo(
    () => state.path.slice(0, state.ply),
    [state.path, state.ply],
  );
  const position = useMemo(() => linePosition(line), [line]);
  const engine = useStubEngine(position.value);
  const [toolsOpen, setToolsOpen] = useState(false);
  const commentInput = useRef<HTMLTextAreaElement>(null);

  const editComment = (to: string[]) => {
    // The box has to be on the page before it can take the focus.
    flushSync(() => {
      dispatch({ type: 'jump', line: to });
      setToolsOpen(true);
    });
    const input = commentInput.current!;
    input.focus();
    input.setSelectionRange(input.value.length, input.value.length);
  };

  return (
    <MoveTreeLayout
      fullHeightPanel
      board={
        <div className="move-tree-editor-board">
          <MoveTreeTitle id={id} name={name} refetch={refetch} />
          <div className="move-tree-editor-board-row">
            {engine.settings.on && (
              <EvalBar score={engine.lines[0]?.score} orientation={side} />
            )}
            <div className="move-tree-editor-board-squares">
              <Board
                position={position}
                orientation={side}
                animatePieces
                showMoveHints
                onMove={(move) => dispatch({ type: 'play', move })}
              />
            </div>
          </div>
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
                canMakeMainLine={
                  editorReducer(state, { type: 'makeMainLine' }) !== state
                }
                canPromote={editorReducer(state, { type: 'promote' }) !== state}
                canDelete={state.ply > 0}
                onMakeMainLine={() => dispatch({ type: 'makeMainLine' })}
                onPromote={() => dispatch({ type: 'promote' })}
                onDelete={() => dispatch({ type: 'delete' })}
                commentBox={{
                  line,
                  comment: findMoveNode(state.tree, line)?.comment ?? '',
                  onComment: (text) => dispatch({ type: 'comment', text }),
                  inputRef: commentInput,
                }}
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
        book={
          <BookPanel
            line={line}
            onPlay={(san) => dispatch({ type: 'play', move: san })}
          />
        }
        engine={<EnginePanel engine={engine} />}
      />
    </MoveTreeLayout>
  );
}
