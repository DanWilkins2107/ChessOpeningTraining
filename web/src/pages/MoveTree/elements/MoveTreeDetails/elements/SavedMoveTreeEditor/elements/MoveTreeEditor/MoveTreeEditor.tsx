import { useMemo, useRef, useState } from 'react';
import type { ComponentProps } from 'react';
import { flushSync } from 'react-dom';
import type { PartialMove } from 'chess.ts';
import { Board } from '../../../../../../../../elements/Board/Board';
import { EditorBoardRow } from './elements/EditorBoardRow/EditorBoardRow';
import { BookPanel } from './elements/BookPanel/BookPanel';
import { EnginePanel } from './elements/EnginePanel/EnginePanel';
import { SaveLockCard } from './elements/SaveLockCard/SaveLockCard';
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
import { useEditorState } from './elements/useEditorState/useEditorState';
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
  const [state, setState, saveLock] = useEditorState(title.id, saved, save);
  const { tree, path, ply } = state;
  const line = useMemo(() => currentLine({ path, ply }), [path, ply]);
  const position = useMemo(() => linePosition(line), [line]);
  const play = (move: string | PartialMove) =>
    setState((current) => playInEditor(current, move));
  const engine = useStockfish(position.value);
  const [toolsOpen, setToolsOpen] = useState(false);
  const commentInput = useRef<HTMLTextAreaElement>(null);

  const editComment = (to: string[]) => {
    if (saveLock.lock) return;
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
          <EditorBoardRow>
            <Board
              position={position}
              orientation={side}
              animatePieces
              showMoveHints
              onMove={saveLock.lock ? undefined : play}
            />
            {saveLock.lock && (
              <SaveLockCard
                lock={saveLock.lock}
                onRetry={saveLock.retry}
                onRevert={saveLock.revert}
                onOverwrite={saveLock.overwrite}
              />
            )}
          </EditorBoardRow>
          <MoveNav state={state} setState={setState} />
        </div>
      }
    >
      <MoveTreePanel
        moves={
          tree.length > 0 ? (
            <>
              {!saveLock.lock && (
                <EditingTools
                  state={state}
                  setState={setState}
                  open={toolsOpen}
                  onToggle={() => setToolsOpen(!toolsOpen)}
                  commentInput={commentInput}
                />
              )}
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
