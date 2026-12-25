import { useMemo, useState } from 'react';
import type { PartialMove } from 'chess.ts';
import { Board } from '../../../../../../../../elements/Board/Board';
import { BookPanel } from './elements/BookPanel/BookPanel';
import { EnginePanel } from './elements/EnginePanel/EnginePanel';
import { EditingTools } from './elements/EditingTools/EditingTools';
import { MoveList } from './elements/MoveList/MoveList';
import { MoveNav } from './elements/MoveNav/MoveNav';
import { MoveTreeLayout } from '../../../../../../shared/MoveTreeLayout/MoveTreeLayout';
import { MoveTreePanel } from '../../../../../../shared/MoveTreePanel/MoveTreePanel';
import { linePosition } from '../../../../../../../../shared/linePosition/linePosition';
import { playInEditor } from './elements/playInEditor/playInEditor';
import { currentLine } from './shared/currentLine/currentLine';
import type { EditorState } from './shared/EditorState/EditorState';
import { useStubEngine } from './elements/useStubEngine/useStubEngine';
import type { Side } from '../../../../../../../../shared/Side/Side';
import './MoveTreeEditor.css';

type MoveTreeEditorProps = { name: string; side: Side };

export function MoveTreeEditor({ name, side }: MoveTreeEditorProps) {
  const [state, setState] = useState<EditorState>({
    tree: [],
    path: [],
    ply: 0,
  });
  const { tree, path, ply } = state;
  const line = useMemo(() => currentLine({ path, ply }), [path, ply]);
  const position = useMemo(() => linePosition(line), [line]);
  const play = (move: string | PartialMove) =>
    setState((current) => playInEditor(current, move));
  const engine = useStubEngine(position.value);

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
            onMove={play}
          />
          <MoveNav state={state} setState={setState} />
        </div>
      }
    >
      <MoveTreePanel
        moves={
          tree.length > 0 ? (
            <>
              <EditingTools state={state} setState={setState} />
              <MoveList state={state} setState={setState} />
            </>
          ) : undefined
        }
        book={<BookPanel line={line} onPlay={play} />}
        engine={<EnginePanel engine={engine} />}
      />
    </MoveTreeLayout>
  );
}
