import { useMemo, useReducer, useState } from 'react';
import { MoveToolbar, indexes, moveName } from '../MoveToolbar/MoveToolbar';
import { NewTreeDialog } from '../NewTreeDialog/NewTreeDialog';
import { Board } from '../../../../elements/Board/Board';
import { MoveList } from '../MoveList/MoveList';
import { MoveNav } from '../MoveNav/MoveNav';
import { MoveTreeLayout } from '../MoveTreeLayout/MoveTreeLayout';
import { MoveTreePanel } from '../MoveTreePanel/MoveTreePanel';
import { editorReducer } from '../editorReducer/editorReducer';
import { linePosition } from '../linePosition/linePosition';
import './MoveTreeEditor.css';

type MoveTreeEditorProps = { name: string; side: 'white' | 'black' };

export function MoveTreeEditor({ name, side }: MoveTreeEditorProps) {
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
  const [notice, setNotice] = useState<string | null>(null);
  const [newTree, setNewTree] = useState(false);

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
            <div className="move-tree-editor-moves">
              <MoveToolbar
                line={line}
                tree={state.tree}
                notice={notice}
                onMainLine={() => dispatch({ type: 'mainLine' })}
                onPromote={() => dispatch({ type: 'promote' })}
                onNewTree={() => setNewTree(true)}
                onDelete={() => dispatch({ type: 'delete' })}
              />
              {newTree && (
                <NewTreeDialog
                  treeName={name}
                  side={side}
                  line={line}
                  movesAfter={indexes(state.tree, line).after}
                  moveLabel={moveName(line)}
                  onCancel={() => setNewTree(false)}
                  onCreate={(summary) => {
                    setNewTree(false);
                    setNotice(summary);
                  }}
                />
              )}
              <MoveList
                tree={state.tree}
                current={line}
                onJump={(to) => {
                  setNotice(null);
                  dispatch({ type: 'jump', line: to });
                }}
              />
            </div>
          ) : undefined
        }
      />
    </MoveTreeLayout>
  );
}
