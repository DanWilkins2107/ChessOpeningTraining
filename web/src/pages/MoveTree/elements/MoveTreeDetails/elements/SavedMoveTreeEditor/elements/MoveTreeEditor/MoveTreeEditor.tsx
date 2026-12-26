import { useMemo, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import type { PartialMove } from 'chess.ts';
import { Board } from '../../../../../../../../elements/Board/Board';
import { CapErrorNotice } from './elements/CapErrorNotice/CapErrorNotice';
import { EditorBoardRow } from './elements/EditorBoardRow/EditorBoardRow';
import { BookPanel } from './elements/BookPanel/BookPanel';
import { EnginePanel } from './elements/EnginePanel/EnginePanel';
import { EditingTools } from './elements/EditingTools/EditingTools';
import { MoveArrows } from './elements/MoveArrows/MoveArrows';
import { MoveList } from './elements/MoveList/MoveList';
import { MoveNav } from './elements/MoveNav/MoveNav';
import { MoveTreeLayout } from '../../../../../../shared/MoveTreeLayout/MoveTreeLayout';
import { MoveTreePanel } from '../../../../../../shared/MoveTreePanel/MoveTreePanel';
import { MoveTreeTitle } from './elements/MoveTreeTitle/MoveTreeTitle';
import { linePosition } from '../../../../../../../../shared/linePosition/linePosition';
import { playInEditor } from './elements/playInEditor/playInEditor';
import { currentLine } from './shared/currentLine/currentLine';
import { goToLine } from './shared/goToLine/goToLine';
import { useEditorState } from './elements/useEditorState/useEditorState';
import { useStockfish } from './elements/useStockfish/useStockfish';
import type { MoveTree } from '../../../../shared/MoveTree/MoveTree';
import type { SavedMoves } from '../../shared/SavedMoves/SavedMoves';
import './MoveTreeEditor.css';

type MoveTreeEditorProps = {
  id: string;
  moveTree: MoveTree;
  saved: SavedMoves;
  save: (edited: SavedMoves) => Promise<number>;
  refetch: () => Promise<unknown>;
};

export function MoveTreeEditor({
  id,
  moveTree,
  saved,
  save,
  refetch,
}: MoveTreeEditorProps) {
  const { name, side } = moveTree;
  const [state, setState, capError] = useEditorState(saved, save);
  const { tree, path, ply } = state;
  const line = useMemo(() => currentLine({ path, ply }), [path, ply]);
  const position = useMemo(() => linePosition(line), [line]);
  const play = (move: string | PartialMove) =>
    setState((current) => playInEditor(current, move));
  const fen = position.value;
  const engine = useStockfish(fen);
  const [hoveredLine, setHoveredLine] = useState<number>();
  const [toolsOpen, setToolsOpen] = useState(false);
  const commentInput = useRef<HTMLTextAreaElement>(null);

  const editComment = (to: string[]) => {
    // The box has to be on the page before it can take the focus.
    flushSync(() => {
      setState((current) => goToLine(current, to));
      setToolsOpen(true);
    });
    const input = commentInput.current!;
    input.focus();
    input.setSelectionRange(input.value.length, input.value.length);
  };

  return (
    <MoveTreeLayout
      fullHeightPanel
      board={
        <div className="move-tree-editor-board">
          <MoveTreeTitle id={id} name={name} refetch={refetch} />
          <EditorBoardRow>
            <Board
              position={position}
              orientation={side}
              animatePieces
              showMoveHints
              onMove={play}
            >
              <MoveArrows
                fen={fen}
                lines={engine.lines}
                hoveredLine={hoveredLine}
                orientation={side}
              />
            </Board>
          </EditorBoardRow>
          <MoveNav state={state} setState={setState} />
          {capError.current && (
            <CapErrorNotice
              // Added again for each error, so screen readers announce repeats.
              key={capError.current.id}
              message={capError.current.message}
              onDismiss={capError.dismiss}
            />
          )}
        </div>
      }
    >
      <MoveTreePanel
        moves={
          tree.length > 0 ? (
            <>
              <EditingTools
                state={state}
                setState={setState}
                open={toolsOpen}
                onToggle={() => setToolsOpen(!toolsOpen)}
                moveTree={moveTree}
                commentInput={commentInput}
              />
              <MoveList
                state={state}
                setState={setState}
                onEditComment={editComment}
              />
            </>
          ) : undefined
        }
        book={<BookPanel line={line} onPlay={play} />}
        engine={
          <EnginePanel fen={fen} engine={engine} onHoverLine={setHoveredLine} />
        }
      />
    </MoveTreeLayout>
  );
}
