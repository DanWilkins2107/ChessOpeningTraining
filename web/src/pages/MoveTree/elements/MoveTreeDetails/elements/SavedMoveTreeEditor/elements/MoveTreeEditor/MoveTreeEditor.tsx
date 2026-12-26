import { useMemo, useRef, useState } from 'react';
import type { ComponentProps } from 'react';
import { flushSync } from 'react-dom';
import type { PartialMove } from 'chess.ts';
import { Board } from '../../../../../../../../elements/Board/Board';
import { BookPanel } from './elements/BookPanel/BookPanel';
import { EnginePanel } from './elements/EnginePanel/EnginePanel';
import { EditingTools } from './elements/EditingTools/EditingTools';
import { MoveList } from './elements/MoveList/MoveList';
import { MoveNav } from './elements/MoveNav/MoveNav';
import { MoveTreeLayout } from '../../../../../../shared/MoveTreeLayout/MoveTreeLayout';
import { MoveTreePanel } from '../../../../../../shared/MoveTreePanel/MoveTreePanel';
import { MoveTreeTitle } from './elements/MoveTreeTitle/MoveTreeTitle';
import { linePosition } from '../../../../../../../../shared/linePosition/linePosition';
import { playInEditor } from './elements/playInEditor/playInEditor';
import { currentLine } from './shared/currentLine/currentLine';
import { goToLine } from './shared/goToLine/goToLine';
import type { EditorState } from './shared/EditorState/EditorState';
import type { SetEditorState } from './shared/SetEditorState/SetEditorState';
import { useAutosave } from './elements/useAutosave/useAutosave';
import { useStockfish } from './elements/useStockfish/useStockfish';
import type { SavedMoves } from '../../shared/SavedMoves/SavedMoves';
import type { Side } from '../../../../../../../../shared/Side/Side';
import './MoveTreeEditor.css';

type MoveTreeEditorProps = {
  title: ComponentProps<typeof MoveTreeTitle>;
  side: Side;
  saved: SavedMoves;
  save: (edited: SavedMoves) => Promise<number>;
};

export function MoveTreeEditor({
  title,
  side,
  saved,
  save,
}: MoveTreeEditorProps) {
  const [state, setShownState] = useState<EditorState>({
    tree: saved.moves,
    path: [],
    ply: 0,
  });
  const { tree, path, ply } = state;
  const autosave = useAutosave(saved.version, save);
  // Up to date even between renders, so no edit is worked out from old moves.
  const latest = useRef(state);
  const setState: SetEditorState = (update) => {
    const next = update(latest.current);
    if (next.tree !== latest.current.tree) autosave(next.tree);
    latest.current = next;
    setShownState(next);
  };
  const line = useMemo(() => currentLine({ path, ply }), [path, ply]);
  const position = useMemo(() => linePosition(line), [line]);
  const play = (move: string | PartialMove) =>
    setState((current) => playInEditor(current, move));
  const engine = useStockfish(position.value);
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
          <MoveTreeTitle
            id={title.id}
            name={title.name}
            refetch={title.refetch}
          />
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
              <EditingTools
                state={state}
                setState={setState}
                open={toolsOpen}
                onToggle={() => setToolsOpen(!toolsOpen)}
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
        engine={<EnginePanel engine={engine} />}
      />
    </MoveTreeLayout>
  );
}
