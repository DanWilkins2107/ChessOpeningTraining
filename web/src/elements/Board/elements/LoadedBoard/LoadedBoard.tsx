import './LoadedBoard.css';
import type { PartialMove } from 'chess.ts';
import { use } from 'react';
import type { ReactNode } from 'react';
import { BoardPieces } from '../../../../shared/BoardPieces/BoardPieces';
import { BoardSquares } from '../../../../shared/BoardSquares/BoardSquares';
import { PromotionPicker } from './elements/PromotionPicker/PromotionPicker';
import { boardAxes } from '../../../../shared/boardAxes/boardAxes';
import { shownFen } from './elements/shownFen/shownFen';
import { targetSquares } from './elements/targetSquares/targetSquares';
import { useMoveSelection } from './elements/useMoveSelection/useMoveSelection';
import { usePieceDrag } from './elements/usePieceDrag/usePieceDrag';
import { useTrackedPieces } from './elements/useTrackedPieces/useTrackedPieces';
import type { Side } from '../../../../shared/Side/Side';

type LoadedBoardProps = {
  position: Promise<string>;
  orientation: Side;
  animatePieces: boolean;
  showMoveHints: boolean;
  onMove?: (move: PartialMove) => void;
  // Painted over the squares, but under the pieces.
  children?: ReactNode;
};

export function LoadedBoard({
  position,
  orientation,
  animatePieces,
  showMoveHints,
  onMove,
  children,
}: LoadedBoardProps) {
  const fen = use(position);
  const { files, ranks } = boardAxes(orientation);
  const {
    selected,
    clicked,
    choose,
    drop,
    pickUp,
    promoting,
    promote,
    cancelPromotion,
  } = useMoveSelection(fen, onMove);
  const pieces = useTrackedPieces(shownFen(fen, promoting));
  const { dragged, pointerProps } = usePieceDrag({
    files,
    ranks,
    pickUp,
    drop,
  });
  const boardInteraction: {
    className: string;
    pointerHandlers: Partial<typeof pointerProps>;
  } = onMove
    ? { className: 'board board-interactive', pointerHandlers: pointerProps }
    : { className: 'board', pointerHandlers: {} };

  return (
    <div
      className={boardInteraction.className}
      onPointerDown={boardInteraction.pointerHandlers.onPointerDown}
      onPointerMove={boardInteraction.pointerHandlers.onPointerMove}
      onPointerUp={boardInteraction.pointerHandlers.onPointerUp}
      onPointerCancel={boardInteraction.pointerHandlers.onPointerCancel}
    >
      <BoardSquares
        files={files}
        ranks={ranks}
        pieces={pieces}
        selected={selected?.square}
        clicked={clicked}
        targets={targetSquares(selected)}
        showHints={showMoveHints}
        onSquareClick={onMove && choose}
      />
      {children}
      <BoardPieces
        files={files}
        ranks={ranks}
        pieces={pieces}
        animate={animatePieces}
        dragged={dragged}
      />
      {promoting && (
        <PromotionPicker
          color={promoting.color}
          onPick={promote}
          onCancel={cancelPromotion}
        />
      )}
    </div>
  );
}
