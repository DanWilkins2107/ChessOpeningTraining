import { useMemo } from 'react';
import type { ComponentProps } from 'react';
import type { PartialMove } from 'chess.ts';
import { Board } from '../../../../../../../../elements/Board/Board';
import { EditorBoardRow } from './elements/EditorBoardRow/EditorBoardRow';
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
import { useCommentEditing } from './elements/useCommentEditing/useCommentEditing';
import { SaveLockCard } from './elements/SaveLockCard/SaveLockCard';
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
  fetchVersion: () => Promise<number>;
};

export function MoveTreeEditor({
  title,
  side,
  saved,
  save,
  fetchVersion,
}: MoveTreeEditorProps) {
  const { state, setState, lock, retrySave, overwriteSaved, revertToSaved } =
    useEditorState(saved, save, fetchVersion);
  const locked = lock !== undefined;
  const { tree, path, ply } = state;
  const line = useMemo(() => currentLine({ path, ply }), [path, ply]);
  const position = useMemo(() => linePosition(line), [line]);
  const play = (move: string | PartialMove) =>
    setState((current) => playInEditor(current, move));
  const engine = useStockfish(position.value);
  const { toolsOpen, toggleTools, commentInput, editComment } =
    useCommentEditing(setState, locked);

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
              onMove={locked ? undefined : play}
            />
            <SaveLockCard
              lock={lock}
              onRetry={retrySave}
              onRevert={revertToSaved}
              onOverwrite={overwriteSaved}
            />
          </EditorBoardRow>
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
                locked={locked}
                open={toolsOpen}
                onToggle={toggleTools}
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
