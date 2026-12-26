import { useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { Board } from '../../../../../../../../elements/Board/Board';
import { BookPanel } from './elements/BookPanel/BookPanel';
import { EnginePanel } from './elements/EnginePanel/EnginePanel';
import { EditingTools } from './elements/EditingTools/EditingTools';
import { MoveList } from './elements/MoveList/MoveList';
import { MoveNav } from './elements/MoveNav/MoveNav';
import { MoveTreeLayout } from '../../../../../../shared/MoveTreeLayout/MoveTreeLayout';
import { MoveTreePanel } from '../../../../../../shared/MoveTreePanel/MoveTreePanel';
import { MoveTreeTitle } from './elements/MoveTreeTitle/MoveTreeTitle';
import { editorReducer } from './elements/editorReducer/editorReducer';
import { findMoveNode } from '../../../../../../../../shared/findMoveNode/findMoveNode';
import { useMoveEditor } from './elements/useMoveEditor/useMoveEditor';
import { useStockfish } from './elements/useStockfish/useStockfish';
import type { Side } from '../../../../../../../../shared/Side/Side';
import './MoveTreeEditor.css';

type MoveTreeEditorProps = {
  id: string;
  name: string;
  side: Side;
  startFen?: string;
  refetch: () => Promise<unknown>;
};

export function MoveTreeEditor({
  id,
  name,
  side,
  startFen,
  refetch,
}: MoveTreeEditorProps) {
  const { state, dispatch, line, position, play } = useMoveEditor(startFen);
  const engine = useStockfish(position.value);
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
          <Board
            position={position}
            orientation={side}
            animatePieces
            showMoveHints
            onMove={play}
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
                  startFen,
                  comment: findMoveNode(state.tree, line)?.comment ?? '',
                  onComment: (text) => dispatch({ type: 'comment', text }),
                  inputRef: commentInput,
                }}
              />
              <MoveList
                tree={state.tree}
                current={line}
                startFen={startFen}
                onJump={(to) => dispatch({ type: 'jump', line: to })}
                onEditComment={editComment}
              />
            </>
          ) : undefined
        }
        book={<BookPanel line={line} startFen={startFen} onPlay={play} />}
        engine={<EnginePanel engine={engine} />}
      />
    </MoveTreeLayout>
  );
}
