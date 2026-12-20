import { useMemo, useReducer } from 'react';
import { Board } from '../../../../elements/Board/Board';
import { MoveList } from '../MoveList/MoveList';
import { MoveNav } from '../MoveNav/MoveNav';
import { MoveTreeLayout } from '../MoveTreeLayout/MoveTreeLayout';
import { MoveTreePanel } from '../MoveTreePanel/MoveTreePanel';
import { editorReducer } from '../editorReducer/editorReducer';
import { linePosition } from '../linePosition/linePosition';
import type { MoveNode } from '../../../../shared/MoveNode/MoveNode';
import { EngineTab } from '../EngineTab/EngineTab';
import './MoveTreeEditor.css';

type MoveTreeEditorProps = {
  name: string;
  side: 'white' | 'black';
  initialLine?: string[];
  initialTab?: number;
};

export function MoveTreeEditor({
  name,
  side,
  initialLine = [],
  initialTab,
}: MoveTreeEditorProps) {
  const [state, dispatch] = useReducer(editorReducer, initialLine, (line) =>
    line.reduce((s, move) => editorReducer(s, { type: 'play', move }), {
      tree: [] as MoveNode[],
      path: [] as string[],
      ply: 0,
    }),
  );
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
        initialTab={initialTab}
        engine={
          <EngineTab fen={(position as unknown as { value: string }).value} />
        }
        moves={
          state.tree.length > 0 ? (
            <MoveList
              tree={state.tree}
              current={line}
              onJump={(to) => dispatch({ type: 'jump', line: to })}
            />
          ) : undefined
        }
      />
    </MoveTreeLayout>
  );
}
