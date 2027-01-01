import './BoardPieces.css';
import type { PlacedPiece } from '../placedPiece/placedPiece';

type BoardPiecesProps = {
  files: string[];
  ranks: number[];
  pieces: PlacedPiece[];
  animate: boolean;
  dragged?: string;
};

export function BoardPieces({
  files,
  ranks,
  pieces,
  animate,
  dragged,
}: BoardPiecesProps) {
  const placeOf = (square: string) =>
    square === dragged
      ? 'translate(calc(var(--drag-x) - 50%), calc(var(--drag-y) - 50%))'
      : `translate(${files.indexOf(square[0]) * 100}%, ${ranks.indexOf(Number(square[1])) * 100}%)`;

  return (
    <>
      {pieces.map(({ id, square, piece }) => (
        <img
          key={id}
          className={[
            'board-piece',
            !animate && 'board-piece-still',
            square === dragged && 'board-piece-dragged',
          ]
            .filter(Boolean)
            .join(' ')}
          src={piece.image}
          alt=""
          style={{ transform: placeOf(square) }}
        />
      ))}
    </>
  );
}
