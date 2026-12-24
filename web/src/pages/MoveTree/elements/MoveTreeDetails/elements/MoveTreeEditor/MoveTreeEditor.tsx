import { useMemo, useReducer, useState } from 'react';
import { Board } from '../../../../../../elements/Board/Board';
import { BookPanel } from './elements/BookPanel/BookPanel';
import { EditingTools } from './elements/EditingTools/EditingTools';
import { MoveList } from './elements/MoveList/MoveList';
import { MoveNav } from './elements/MoveNav/MoveNav';
import { MoveTreeLayout } from '../../../../shared/MoveTreeLayout/MoveTreeLayout';
import { MoveTreePanel } from '../../../../shared/MoveTreePanel/MoveTreePanel';
import {
  RenameButton,
  RenameMoveTree,
} from '../../../../../../shared/RenameMoveTree/RenameMoveTree';
import { editorReducer } from './elements/editorReducer/editorReducer';
import { linePosition } from './elements/linePosition/linePosition';
import type { Side } from '../../../../../../shared/Side/Side';
import './MoveTreeEditor.css';

type MoveTreeEditorProps = { id: string; name: string; side: Side };

export function MoveTreeEditor({ id, name, side }: MoveTreeEditorProps) {
  const [renaming, setRenaming] = useState(false);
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

  return (
    <MoveTreeLayout
      fullHeightPanel
      board={
        <div className="move-tree-editor-board">
          {renaming ? (
            <RenameMoveTree
              id={id}
              name={name}
              onClose={() => setRenaming(false)}
            />
          ) : (
            <div className="move-tree-editor-heading">
              <h1 className="move-tree-editor-title">{name}</h1>
              <RenameButton name={name} onClick={() => setRenaming(true)} />
            </div>
          )}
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
                canDelete={state.ply > 0}
                onMakeMainLine={() => dispatch({ type: 'makeMainLine' })}
                onPromote={() => dispatch({ type: 'promote' })}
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
    </MoveTreeLayout>
  );
}
