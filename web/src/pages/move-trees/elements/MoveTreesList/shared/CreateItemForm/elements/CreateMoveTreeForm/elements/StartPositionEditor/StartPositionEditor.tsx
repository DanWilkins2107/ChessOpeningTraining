import { useId, useState } from 'react';
import { boardAxes } from '../../../../../../../../../../shared/boardAxes/boardAxes';
import { BoardPieces } from '../../../../../../../../../../shared/BoardPieces/BoardPieces';
import { BoardSquares } from '../../../../../../../../../../shared/BoardSquares/BoardSquares';
import { readPlacement } from '../../../../../../../../../../shared/readPlacement/readPlacement';
import type { Side } from '../../../../../../../../../../shared/Side/Side';
import { movePieceIgnoringRules } from './elements/movePieceIgnoringRules/movePieceIgnoringRules';
import './StartPositionEditor.css';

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
  const [selected, setSelected] = useState<string>();
  const pieces = [...readPlacement(fen)].map(([square, piece], id) => ({
    id,
    square,
    piece,
  }));

  function selectOrMovePiece(square: string) {
    if (!selected) {
      if (pieces.some((piece) => piece.square === square)) setSelected(square);
      return;
    }
    setSelected(undefined);
    if (square !== selected)
      onChange(movePieceIgnoringRules(fen, selected, square));
  }

  return (
    <section className="start-position-editor" aria-labelledby={titleId}>
      <h3 id={titleId} className="start-position-editor-title">
        Set up the position
      </h3>
      <div className="start-position-editor-board">
        <BoardSquares
          files={files}
          ranks={ranks}
          pieces={pieces}
          selected={selected}
          showHints
          onSquareClick={selectOrMovePiece}
        />
        <BoardPieces
          files={files}
          ranks={ranks}
          pieces={pieces}
          animate={false}
        />
      </div>
    </section>
  );
}
