import { useMemo, useReducer, useState } from 'react';
import { Board } from '../../../../../../../../elements/Board/Board';
import { BookPanel } from './elements/BookPanel/BookPanel';
import { EnginePanel } from './elements/EnginePanel/EnginePanel';
import { EditingTools } from './elements/EditingTools/EditingTools';
import { MoveArrow } from './elements/MoveArrow/MoveArrow';
import { MoveList } from './elements/MoveList/MoveList';
import { MoveNav } from './elements/MoveNav/MoveNav';
import { MoveTreeLayout } from '../../../../../../shared/MoveTreeLayout/MoveTreeLayout';
import { MoveTreePanel } from '../../../../../../shared/MoveTreePanel/MoveTreePanel';
import { editorReducer } from './elements/editorReducer/editorReducer';
import { linePosition } from '../../../../../../../../shared/linePosition/linePosition';
import { useStubEngine } from './elements/useStubEngine/useStubEngine';
import type { Side } from '../../../../../../../../shared/Side/Side';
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
  const [hoveredLine, setHoveredLine] = useState<number>();
  const arrowLine = engine.lines[hoveredLine ?? 0] ?? engine.lines[0];

  return (
    <MoveTreeLayout
      fullHeightPanel
      board={
        <div className="move-tree-editor-board">
          <h1 className="move-tree-editor-title">{name}</h1>
          <div className="move-tree-editor-board-squares">
            <Board
              position={position}
              orientation={side}
              animatePieces
              showMoveHints
              onMove={(move) => dispatch({ type: 'play', move })}
            />
            {arrowLine && (
              <MoveArrow
                fen={fen}
                san={arrowLine.moves[0]}
                orientation={side}
              />
            )}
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
        engine={
          <EnginePanel fen={fen} engine={engine} onHoverLine={setHoveredLine} />
        }
      />
    </MoveTreeLayout>
  );
}
