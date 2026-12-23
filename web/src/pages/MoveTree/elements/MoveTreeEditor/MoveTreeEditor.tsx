import { useMemo, useReducer, useState } from 'react';
import { Board } from '../../../../elements/Board/Board';
import { MoveList } from '../MoveList/MoveList';
import { MoveNav } from '../MoveNav/MoveNav';
import { MoveTreeLayout } from '../MoveTreeLayout/MoveTreeLayout';
import { MoveTreePanel } from '../MoveTreePanel/MoveTreePanel';
import { editorReducer } from '../editorReducer/editorReducer';
import { linePosition } from '../linePosition/linePosition';
import type { MoveNode } from '../../../../shared/MoveNode/MoveNode';
import { EngineTab, EvalBar, MoveArrow } from '../EngineTab/EngineTab';
import {
  firstMoveSquares,
  useStubEngine,
} from '../EngineTab/stubEngine';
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
  const fen = (position as unknown as { value: string }).value;
  const engine = useStubEngine(fen);
  const [hovered, setHovered] = useState<number | undefined>();
  const arrowLine = engine.lines[hovered ?? 0];
  const arrow = firstMoveSquares(fen, arrowLine?.moves[0]);

  return (
    <MoveTreeLayout
      fullHeightPanel
      board={
        <div className="move-tree-editor-board">
          <h1 className="move-tree-editor-title">{name}</h1>
          <div className="move-tree-editor-board-row">
            {engine.settings.on && (
              <EvalBar score={engine.lines[0]?.score} orientation={side} />
            )}
            <div className="move-tree-editor-board-wrap">
              <Board
                position={position}
                orientation={side}
                animatePieces
                showMoveHints
                onMove={(move) => dispatch({ type: 'play', move })}
              />
              {arrow && <MoveArrow {...arrow} orientation={side} />}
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
        initialTab={initialTab}
        engine={
          <EngineTab fen={fen} engine={engine} onHoverLine={setHovered} />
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
