import './LoadedBoard.css';
import type { PartialMove } from 'chess.ts';
import { use } from 'react';
import { BoardPieces } from './elements/BoardPieces/BoardPieces';
import { BoardSquares } from './elements/BoardSquares/BoardSquares';
import { PromotionPicker } from './elements/PromotionPicker/PromotionPicker';
import { FILES } from './shared/files/files.constants';
import { useMoveSelection } from './elements/useMoveSelection/useMoveSelection';
import { usePieceDrag } from './elements/usePieceDrag/usePieceDrag';
import { useTrackedPieces } from './elements/useTrackedPieces/useTrackedPieces';
import { Side } from '../../../../shared/Side/Side';

const RANKS = [8, 7, 6, 5, 4, 3, 2, 1];

const axesFor = (orientation: Side) =>
  orientation === Side.White
    ? { files: FILES, ranks: RANKS }
    : { files: [...FILES].reverse(), ranks: [...RANKS].reverse() };

type LoadedBoardProps = {
  position: Promise<string>;
  orientation: Side;
  animatePieces: boolean;
  showMoveHints: boolean;
  onMove?: (move: PartialMove) => void;
};

export function LoadedBoard({
  position,
  orientation,
  animatePieces,
  showMoveHints,
  onMove,
}: LoadedBoardProps) {
  const fen = use(position);
  const { files, ranks } = axesFor(orientation);
  const { selected, choose, pickUp, promoting, promote, cancelPromotion } =
    useMoveSelection(fen, onMove);
  const pieces = useTrackedPieces(promoting?.shown ?? fen);
  const { dragged, pointerProps } = usePieceDrag({
    files,
    ranks,
    pickUp,
    drop: choose,
  });

  return (
    <div
      className={onMove ? 'board board-interactive' : 'board'}
      onPointerDown={onMove && pointerProps.onPointerDown}
      onPointerMove={onMove && pointerProps.onPointerMove}
      onPointerUp={onMove && pointerProps.onPointerUp}
      onPointerCancel={onMove && pointerProps.onPointerCancel}
    >
      <BoardSquares
        files={files}
        ranks={ranks}
        pieces={pieces}
        selected={selected?.square}
        targets={selected?.moves.map((move) => move.to)}
        showHints={showMoveHints}
        onSquareClick={onMove && choose}
      />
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
