import { useId } from 'react';
import { boardAxes } from '../../../../../../../../../../shared/boardAxes/boardAxes';
import { BoardPieces } from '../../../../../../../../../../shared/BoardPieces/BoardPieces';
import { BoardSquares } from '../../../../../../../../../../shared/BoardSquares/BoardSquares';
import { editFen } from './shared/editFen/editFen';
import { PiecePalette } from './elements/PiecePalette/PiecePalette';
import { readPlacement } from '../../../../../../../../../../shared/readPlacement/readPlacement';
import type { Side } from '../../../../../../../../../../shared/Side/Side';
import { STANDARD_FEN } from '../../shared/standardFen/standardFen.constants';
import { usePieceSetup } from './elements/usePieceSetup/usePieceSetup';
import './StartPositionEditor.css';

const EMPTY = { board: '8/8/8/8/8/8/8/8', castling: [] };

type StartPositionEditorProps = {
  fen: string;
  side: Side;
  onChange: (fen: string) => void;
};

export function StartPositionEditor({
  fen,
  side,
  onChange,
}: StartPositionEditorProps) {
  const titleId = useId();
  const { files, ranks } = boardAxes(side);
  const setup = usePieceSetup(fen, onChange);
  const pieces = [...readPlacement(fen)].map(([square, piece], id) => ({
    id,
    square,
    piece,
  }));

  return (
    <section className="start-position-editor" aria-labelledby={titleId}>
      <h3 id={titleId} className="start-position-editor-title">
        Set up the position
      </h3>
      {/* TODO 4c5a675a 2027-02-26: let pieces be dragged, on and off the board. */}
      <div className="start-position-editor-board">
        <BoardSquares
          files={files}
          ranks={ranks}
          pieces={pieces}
          selected={setup.selected}
          showHints
          onSquareClick={setup.tapSquare}
        />
        <BoardPieces
          files={files}
          ranks={ranks}
          pieces={pieces}
          animate={false}
        />
      </div>
      <div className="start-position-editor-palette">
        <PiecePalette side={side} tool={setup.tool} onTap={setup.tapTool} />
      </div>
      <div className="start-position-editor-actions">
        <button
          type="button"
          className="start-position-editor-action"
          onClick={() => setup.changePosition(editFen(fen, EMPTY))}
        >
          Clear board
        </button>
        <button
          type="button"
          className="start-position-editor-action"
          onClick={() => setup.changePosition(STANDARD_FEN)}
        >
          Reset
        </button>
      </div>
      {/* TODO 4c5a675a 2027-02-26: add who moves next and the castling allowed. */}
    </section>
  );
}
