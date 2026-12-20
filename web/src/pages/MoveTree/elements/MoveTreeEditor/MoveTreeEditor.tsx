import { useMemo, useReducer } from 'react';
import { Board } from '../../../../elements/Board/Board';
import { MoveList } from '../MoveList/MoveList';
import { MoveNav } from '../MoveNav/MoveNav';
import { MoveTreeLayout } from '../MoveTreeLayout/MoveTreeLayout';
import { MoveTreePanel } from '../MoveTreePanel/MoveTreePanel';
import { editorReducer } from '../editorReducer/editorReducer';
import { linePosition } from '../linePosition/linePosition';
import { findMoveNode } from '../../../../shared/findMoveNode/findMoveNode';
import type { MoveNode } from '../../../../shared/MoveNode/MoveNode';
import './MoveTreeEditor.css';

const countMoves = (nodes: MoveNode[]): number =>
  nodes.reduce((sum, node) => sum + 1 + countMoves(node.children), 0);

const moveName = (line: string[]) => {
  const ply = line.length;
  const number = Math.ceil(ply / 2);
  return `${number}${ply % 2 === 1 ? '.' : '...'} ${line[ply - 1]}`;
};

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
              <MoveList
                tree={state.tree}
                current={line}
                onJump={(to) => dispatch({ type: 'jump', line: to })}
              />
              <div className="move-tree-editor-actions">
                {line.length > 0 ? (
                  <>
                    <span className="move-tree-editor-selected">
                      {moveName(line)}
                      {(() => {
                        const after = countMoves(
                          findMoveNode(state.tree, line)?.children ?? [],
                        );
                        return after > 0 ? (
                          <span className="move-tree-editor-after">
                            {' '}
                            and {after} move{after === 1 ? '' : 's'} after it
                          </span>
                        ) : null;
                      })()}
                    </span>
                    <button
                      type="button"
                      className="move-tree-editor-delete"
                      onClick={() => dispatch({ type: 'delete' })}
                    >
                      Delete
                    </button>
                  </>
                ) : (
                  <span className="move-tree-editor-after">
                    Pick a move to delete it
                  </span>
                )}
              </div>
            </div>
          ) : undefined
        }
      />
    </MoveTreeLayout>
  );
}
