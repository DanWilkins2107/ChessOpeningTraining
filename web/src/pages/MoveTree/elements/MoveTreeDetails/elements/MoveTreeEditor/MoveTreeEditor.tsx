import { useMemo, useReducer, useState } from 'react';
import { Board } from '../../../../../../elements/Board/Board';
import { BookPanel } from './elements/BookPanel/BookPanel';
import { EditingTools } from './elements/EditingTools/EditingTools';
import { MoveList } from './elements/MoveList/MoveList';
import { MoveNav } from './elements/MoveNav/MoveNav';
import { NewTreeDialog } from './elements/NewTreeDialog/NewTreeDialog';
import { MoveTreeLayout } from '../../../../shared/MoveTreeLayout/MoveTreeLayout';
import { MoveTreePanel } from '../../../../shared/MoveTreePanel/MoveTreePanel';
import { editorReducer } from './elements/editorReducer/editorReducer';
import { linePosition } from './elements/linePosition/linePosition';
import type { Side } from '../../../../../../shared/Side/Side';
import './MoveTreeEditor.css';

type MoveTreeEditorProps = {
  name: string;
  side: Side;
  folderId: string | null;
};

export function MoveTreeEditor({ name, side, folderId }: MoveTreeEditorProps) {
  const [state, dispatch] = useReducer(editorReducer, {
    tree: [],
    path: [],
    ply: 0,
  });
  const [newTreeOpen, setNewTreeOpen] = useState(false);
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
                canCreateTree={state.ply > 0}
                canDelete={state.ply > 0}
                onMakeMainLine={() => dispatch({ type: 'makeMainLine' })}
                onPromote={() => dispatch({ type: 'promote' })}
                onNewTree={() => setNewTreeOpen(true)}
                onDelete={() => dispatch({ type: 'delete' })}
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
            line={line}
            onPlay={(san) => dispatch({ type: 'play', move: san })}
          />
        }
      />
      {newTreeOpen && (
        <NewTreeDialog
          treeName={name}
          side={side}
          folderId={folderId}
          line={line}
          onClose={() => setNewTreeOpen(false)}
        />
      )}
    </MoveTreeLayout>
  );
}
