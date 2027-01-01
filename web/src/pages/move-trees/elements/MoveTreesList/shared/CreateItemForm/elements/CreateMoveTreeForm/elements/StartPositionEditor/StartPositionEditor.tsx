import { useId } from 'react';
import { boardAxes } from '../../../../../../../../../../shared/boardAxes/boardAxes';
import { BoardPieces } from '../../../../../../../../../../shared/BoardPieces/BoardPieces';
import { BoardSquares } from '../../../../../../../../../../shared/BoardSquares/BoardSquares';
import { readPlacement } from '../../../../../../../../../../shared/readPlacement/readPlacement';
import type { Side } from '../../../../../../../../../../shared/Side/Side';
import { PiecePalette } from './elements/PiecePalette/PiecePalette';
import { STANDARD_FEN } from '../../shared/standardFen/standardFen.constants';
import { usePieceSetup } from './elements/usePieceSetup/usePieceSetup';
import { TurnPicker } from './elements/TurnPicker/TurnPicker';
import { CastlingPicker } from './elements/CastlingPicker/CastlingPicker';
import { useSetupDrag } from './elements/useSetupDrag/useSetupDrag';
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
  const setup = usePieceSetup(fen, onChange);
  const drag = useSetupDrag({
    files,
    ranks,
    onLift: setup.lift,
    onDrop: setup.drop,
  });
  const placement = readPlacement(fen);
  const pieces = [...placement].map(([square, piece], id) => ({
    id,
    square,
    piece,
  }));

  const [board, turn, rights] = fen.split(' ');

  function clearBoard() {
    setup.changePosition(`8/8/8/8/8/8/8/8 ${turn} - - 0 1`);
  }

  return (
    <section
      className="start-position-editor"
      aria-labelledby={titleId}
      {...drag.pointerProps}
    >
      <h3 id={titleId} className="start-position-editor-title">
        Set up the position
      </h3>
      <div
        className="start-position-editor-board"
        ref={drag.board}
        onPointerDown={(event) => {
          const from = drag.squareAt(event);
          const piece = from && placement.get(from);
          if (piece) drag.grab(event, { piece, from });
        }}
      >
        <BoardSquares
          files={files}
          ranks={ranks}
          pieces={pieces}
          selected={setup.selected}
          draggablePieces
          showHints
          onSquareClick={setup.tapSquare}
        />
        <BoardPieces
          files={files}
          ranks={ranks}
          pieces={pieces.filter(({ square }) => square !== drag.dragged?.from)}
          animate={false}
        />
      </div>
      <div className="start-position-editor-palette">
        <PiecePalette
          side={side}
          tool={setup.tool}
          onTap={setup.tapTool}
          onGrab={(event, piece) => drag.grab(event, { piece })}
        />
      </div>
      <div className="start-position-editor-actions">
        <button
          type="button"
          className="start-position-editor-action"
          onClick={clearBoard}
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
      <div className="start-position-editor-rules">
        <TurnPicker
          turn={turn}
          onChange={(next) => onChange(`${board} ${next} ${rights} - 0 1`)}
        />
        <CastlingPicker
          fen={fen}
          onChange={(next) =>
            onChange(`${board} ${turn} ${next.join('') || '-'} - 0 1`)
          }
        />
      </div>
      {drag.dragged && (
        <img
          className="start-position-editor-dragged"
          src={drag.dragged.piece.image}
          alt=""
        />
      )}
    </section>
  );
}
