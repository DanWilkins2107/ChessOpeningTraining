import { useMemo, useReducer } from 'react';
import { Board } from '../../../../../../../../elements/Board/Board';
import { BookPanel } from './elements/BookPanel/BookPanel';
import { EditingTools } from './elements/EditingTools/EditingTools';
import { MoveList } from './elements/MoveList/MoveList';
import { MoveNav } from './elements/MoveNav/MoveNav';
import { MoveTreeLayout } from '../../../../../../shared/MoveTreeLayout/MoveTreeLayout';
import { MoveTreePanel } from '../../../../../../shared/MoveTreePanel/MoveTreePanel';
import { editorReducer } from './elements/editorReducer/editorReducer';
import { linePosition } from './elements/linePosition/linePosition';
import { stubBook } from './elements/stubBook/stubBook';
import { useAutosave } from './elements/useAutosave/useAutosave';
import type { MoveNode } from '../../../../../../../../shared/MoveNode/MoveNode';
import type { Side } from '../../../../../../../../shared/Side/Side';
import './MoveTreeEditor.css';

type MoveTreeEditorProps = {
  name: string;
  side: Side;
  moves: MoveNode[];
  save: (moves: MoveNode[]) => Promise<void>;
};

export function MoveTreeEditor({
  name,
  side,
  moves,
  save,
}: MoveTreeEditorProps) {
  const [state, dispatch] = useReducer(editorReducer, {
    tree: moves,
    path: [],
    ply: 0,
  });
  useAutosave(state.tree, save);
  const line = useMemo(
    () => state.path.slice(0, state.ply),
    [state.path, state.ply],
  );
  const position = useMemo(() => linePosition(line), [line]);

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
                canMakeMainLine={
                  editorReducer(state, { type: 'makeMainLine' }) !== state
                }
                canPromote={editorReducer(state, { type: 'promote' }) !== state}
                onMakeMainLine={() => dispatch({ type: 'makeMainLine' })}
                onPromote={() => dispatch({ type: 'promote' })}
              />
              <MoveList
                tree={state.tree}
                current={line}
                onJump={(to) => dispatch({ type: 'jump', line: to })}
              />
            </>
          ) : undefined
        }
        book={
          <BookPanel
            moves={stubBook(line)}
            onPlay={(san) => dispatch({ type: 'play', move: san })}
          />
        }
      />
    </MoveTreeLayout>
  );
}
