import { useState } from 'react';
import type { PartialMove } from 'chess.ts';
import { Board } from '../../../../../../../../elements/Board/Board';
import { CapErrorNotice } from './elements/CapErrorNotice/CapErrorNotice';
import { EditorBoardRow } from './elements/EditorBoardRow/EditorBoardRow';
import { BookPanel } from './elements/BookPanel/BookPanel';
import { EnginePanel } from './elements/EnginePanel/EnginePanel';
import { EditingTools } from './elements/EditingTools/EditingTools';
import { LeaveGuard } from './elements/LeaveGuard/LeaveGuard';
import { MoveArrows } from './elements/MoveArrows/MoveArrows';
import { MoveList } from './elements/MoveList/MoveList';
import { MoveNav } from './elements/MoveNav/MoveNav';
import { MoveTreeLayout } from '../../../../../../shared/MoveTreeLayout/MoveTreeLayout';
import { MoveTreePanel } from '../../../../../../shared/MoveTreePanel/MoveTreePanel';
import { MoveTreeTitle } from './elements/MoveTreeTitle/MoveTreeTitle';
import { playInEditor } from './elements/playInEditor/playInEditor';
import { useCommentEditing } from './elements/useCommentEditing/useCommentEditing';
import { SaveLockCard } from './elements/SaveLockCard/SaveLockCard';
import { useEditorState } from './elements/useEditorState/useEditorState';
import { useStockfish } from './elements/useStockfish/useStockfish';
import { useBoardSettings } from '../../../../../../../../shared/useBoardSettings/useBoardSettings';
import type { MoveTree } from '../../../../shared/MoveTree/MoveTree';
import type { SavedMoves } from '../../shared/SavedMoves/SavedMoves';
import './MoveTreeEditor.css';

type MoveTreeEditorProps = {
  id: string;
  moveTree: MoveTree;
  saved: SavedMoves;
  save: (edited: SavedMoves) => Promise<number>;
  fetchVersion: () => Promise<number>;
  refetch: () => Promise<unknown>;
};

export function MoveTreeEditor({
  id,
  moveTree,
  saved,
  save,
  fetchVersion,
  refetch,
}: MoveTreeEditorProps) {
  const { name, side, start_fen: startFen } = moveTree;
  const {
    state,
    setState,
    line,
    position,
    capError,
    lock,
    retrySave,
    overwriteSaved,
    revertToSaved,
    stopCountingAsUnsaved,
    isUnsaved,
    saveNow,
  } = useEditorState(saved, save, fetchVersion, startFen);
  const locked = lock !== undefined;
  const play = (move: string | PartialMove) =>
    setState((current) => playInEditor(current, move, startFen));
  const fen = position.value;
  const engine = useStockfish(fen);
  const { animatePieces, showMoveHints } = useBoardSettings();
  const [hoveredLine, setHoveredLine] = useState<number>();
  const { toolsOpen, toggleTools, commentInput, editComment } =
    useCommentEditing(setState, locked);

  return (
    <MoveTreeLayout
      fullHeightPanel
      board={
        <div className="move-tree-editor-board">
          <MoveTreeTitle id={id} name={name} refetch={refetch} />
          <EditorBoardRow engine={engine} orientation={side} locked={locked}>
            <Board
              position={position}
              orientation={side}
              animatePieces={animatePieces}
              showMoveHints={showMoveHints}
              onMove={locked ? undefined : play}
            >
              <MoveArrows
                fen={fen}
                lines={engine.lines}
                hoveredLine={hoveredLine}
                orientation={side}
              />
            </Board>
            <SaveLockCard
              lock={lock}
              onRetry={retrySave}
              onRevert={revertToSaved}
              onOverwrite={overwriteSaved}
              stopCountingAsUnsaved={stopCountingAsUnsaved}
            />
          </EditorBoardRow>
          <MoveNav state={state} setState={setState} />
          <CapErrorNotice
            error={capError.shownCapError}
            onDismiss={capError.dismiss}
          />
          <LeaveGuard isUnsaved={isUnsaved} saveNow={saveNow} />
        </div>
      }
    >
      <MoveTreePanel
        moves={
          state.tree.length > 0 ? (
            <>
              <EditingTools
                state={state}
                setState={setState}
                locked={locked}
                open={toolsOpen}
                onToggle={toggleTools}
                moveTree={moveTree}
                commentInput={commentInput}
              />
              <MoveList
                state={state}
                setState={setState}
                startFen={startFen}
                onEditComment={editComment}
              />
            </>
          ) : undefined
        }
        book={<BookPanel line={line} startFen={startFen} onPlay={play} />}
        engine={
          <EnginePanel fen={fen} engine={engine} onHoverLine={setHoveredLine} />
        }
      />
    </MoveTreeLayout>
  );
}
