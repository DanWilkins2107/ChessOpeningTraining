import { BoardPieces } from '../../../../../../../../../../elements/Board/elements/LoadedBoard/elements/BoardPieces/BoardPieces';
import { BoardSquares } from '../../../../../../../../../../elements/Board/elements/LoadedBoard/elements/BoardSquares/BoardSquares';
import { FILES } from '../../../../../../../../../../shared/files/files.constants';
import { PIECES } from '../../../../../../../../../../shared/pieces/pieces.constants';
import { Side } from '../../../../../../../../../../shared/Side/Side';
import { RANKS, readBoard } from '../StartPositionEditor/startPosition';
import './StartPositionPreview.css';

type StartPositionPreviewProps = { fen: string; side: Side };

export function StartPositionPreview({ fen, side }: StartPositionPreviewProps) {
  const files = side === Side.White ? FILES : [...FILES].reverse();
  const ranks = side === Side.White ? RANKS : [...RANKS].reverse();
  const pieces = [...readBoard(fen)].map(([square, symbol]) => ({
    id: FILES.indexOf(square[0]) * 8 + Number(square[1]),
    square,
    piece: PIECES[symbol],
  }));

  return (
    <div
      className="start-position-preview"
      role="img"
      aria-label="Start position"
    >
      <div className="start-position-preview-board" inert>
        <BoardSquares
          files={files}
          ranks={ranks}
          pieces={pieces}
          selected={undefined}
          showHints={false}
          onSquareClick={() => {}}
        />
        <BoardPieces
          files={files}
          ranks={ranks}
          pieces={pieces}
          animate={false}
        />
      </div>
    </div>
  );
}
