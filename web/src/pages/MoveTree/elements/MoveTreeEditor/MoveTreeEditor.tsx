import { useMemo, useReducer, useState } from 'react';
import { Board } from '../../../../elements/Board/Board';
import { EnginePanel } from '../EnginePanel/EnginePanel';
import { EvalBar } from '../EvalBar/EvalBar';
import { MoveArrow } from '../MoveArrow/MoveArrow';
import { MoveList } from '../MoveList/MoveList';
import { MoveNav } from '../MoveNav/MoveNav';
import { MoveTreeLayout } from '../MoveTreeLayout/MoveTreeLayout';
import { MoveTreePanel } from '../MoveTreePanel/MoveTreePanel';
import { editorReducer } from '../editorReducer/editorReducer';
import { linePosition } from '../linePosition/linePosition';
import { moveSquares } from '../moveSquares/moveSquares';
import { useStubEngine } from '../useStubEngine/useStubEngine';
import type { Side } from '../../../../shared/Side/Side';
import './MoveTreeEditor.css';

type MoveTreeEditorProps = { name: string; side: Side };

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
  const fen = position.value;
  const engine = useStubEngine(fen);
  const [hoveredLine, setHoveredLine] = useState(0);
  const arrowLine = engine.lines[hoveredLine] ?? engine.lines[0];
  const arrow = arrowLine && moveSquares(fen, arrowLine.moves[0]);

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
            <div className="move-tree-editor-board-squares">
              <Board
                position={position}
                orientation={side}
                animatePieces
                showMoveHints
                onMove={(move) => dispatch({ type: 'play', move })}
              />
              {arrow && (
                <MoveArrow from={arrow.from} to={arrow.to} orientation={side} />
              )}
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
            <MoveList
              tree={state.tree}
              current={line}
              onJump={(to) => dispatch({ type: 'jump', line: to })}
            />
          ) : undefined
        }
        engine={
          <EnginePanel
            fen={fen}
            engine={engine}
            onHoverLine={(index = 0) => setHoveredLine(index)}
          />
        }
      />
    </MoveTreeLayout>
  );
}
