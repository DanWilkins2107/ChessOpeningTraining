import './LoadedBoard.css';
import type { Move, PartialMove } from 'chess.ts';
import { use } from 'react';
import type { ReactNode } from 'react';
import { BoardPieces } from './elements/BoardPieces/BoardPieces';
import { BoardSquares } from './elements/BoardSquares/BoardSquares';
import { PromotionPicker } from './elements/PromotionPicker/PromotionPicker';
import { FILES } from '../../../../shared/files/files.constants';
import { useMoveSelection } from './elements/useMoveSelection/useMoveSelection';
import { usePieceDrag } from './elements/usePieceDrag/usePieceDrag';
import { useTrackedPieces } from './elements/useTrackedPieces/useTrackedPieces';
import { Side } from '../../../../shared/Side/Side';

const RANKS = [8, 7, 6, 5, 4, 3, 2, 1];

const axesFor = (orientation: Side) =>
  orientation === Side.White
    ? { files: FILES, ranks: RANKS }
    : { files: [...FILES].reverse(), ranks: [...RANKS].reverse() };

const shownFen = (fen: string, promoting?: { shown: string }) =>
  promoting?.shown ?? fen;

const targetSquares = (selected?: { moves: Move[] }) =>
  selected?.moves.map((move) => move.to);

const boardClass = (interactive: boolean) =>
  interactive ? 'board board-interactive' : 'board';

const pointersFor = <Pointers extends object>(
  interactive: boolean,
  pointerProps: Pointers,
): Partial<Pointers> => (interactive ? pointerProps : {});

type LoadedBoardProps = {
  position: Promise<string>;
  orientation: Side;
  animatePieces: boolean;
  showMoveHints: boolean;
  hideCoordinates?: boolean;
  onMove?: (move: PartialMove) => void;
  // Painted over the squares, but under the pieces.
  children?: ReactNode;
};

export function LoadedBoard({
  position,
  orientation,
  animatePieces,
  showMoveHints,
  hideCoordinates,
  onMove,
  children,
}: LoadedBoardProps) {
  const fen = use(position);
  const { files, ranks } = axesFor(orientation);
  const { selected, choose, pickUp, promoting, promote, cancelPromotion } =
    useMoveSelection(fen, onMove);
  const pieces = useTrackedPieces(shownFen(fen, promoting));
  const { dragged, pointerProps } = usePieceDrag({
    files,
    ranks,
    pickUp,
    drop: choose,
  });
  const interactive = onMove !== undefined;
  const pointers = pointersFor(interactive, pointerProps);

  return (
    <div
      className={boardClass(interactive)}
      onPointerDown={pointers.onPointerDown}
      onPointerMove={pointers.onPointerMove}
      onPointerUp={pointers.onPointerUp}
      onPointerCancel={pointers.onPointerCancel}
    >
      <BoardSquares
        files={files}
        ranks={ranks}
        pieces={pieces}
        selected={selected?.square}
        targets={targetSquares(selected)}
        showHints={showMoveHints}
        hideCoordinates={hideCoordinates}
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
