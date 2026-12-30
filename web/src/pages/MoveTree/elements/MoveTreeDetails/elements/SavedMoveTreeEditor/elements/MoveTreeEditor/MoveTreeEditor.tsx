import { useNavigate } from 'react-router-dom';
import { MOVE_TREES_ROUTE_PATH } from '../../../../../../../move-trees/router.constants';
import { useState } from 'react';
import type { PartialMove } from 'chess.ts';
import { CapErrorNotice } from './elements/CapErrorNotice/CapErrorNotice';
import { EditorBoard } from './elements/EditorBoard/EditorBoard';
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
import { useEditingTools } from './elements/useEditingTools/useEditingTools';
import { SaveLockCard } from './elements/SaveLockCard/SaveLockCard';
import { useEditorState } from './elements/useEditorState/useEditorState';
import { useStockfish } from './elements/useStockfish/useStockfish';
import type { MoveTree } from '../../../../shared/MoveTree/MoveTree';
import type { SavedMoves } from '../../shared/SavedMoves/SavedMoves';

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
  const navigate = useNavigate();
  const { name, side, start_fen: startFen } = moveTree;
  const {
    state,
    setState,
    editNow,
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
  const [hoveredLine, setHoveredLine] = useState<number>();
  const {
    toolsOpen,
    toolsHidden,
    toggleTools,
    commentInput,
    editComment,
    newTreeDialog,
    showMoves,
  } = useEditingTools(state, setState, editNow, locked);

  return (
    <MoveTreeLayout
      fullHeightPanel
      board={
        <>
          <MoveTreeTitle
            id={id}
            name={name}
            refetch={refetch}
            onDeleted={async () => {
              stopCountingAsUnsaved();
              await navigate(MOVE_TREES_ROUTE_PATH, { replace: true });
            }}
          />
          <EditorBoardRow engine={engine} orientation={side} locked={locked}>
            <EditorBoard
              position={position}
              orientation={side}
              onMove={locked ? undefined : play}
            >
              <MoveArrows
                fen={fen}
                lines={engine.lines}
                hoveredLine={hoveredLine}
                orientation={side}
              />
            </EditorBoard>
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
        </>
      }
    >
      <MoveTreePanel
        moves={
          showMoves ? (
            <>
              <EditingTools
                state={state}
                setState={setState}
                visibility={{
                  hidden: toolsHidden,
                  open: toolsOpen,
                  onToggle: toggleTools,
                }}
                newTreeDialog={newTreeDialog}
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
