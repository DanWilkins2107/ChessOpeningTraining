import { useId } from 'react';
import { boardAxes } from '../../../../../../../../../../shared/boardAxes/boardAxes';
import { BoardPieces } from '../../../../../../../../../../shared/BoardPieces/BoardPieces';
import { BoardSquares } from '../../../../../../../../../../shared/BoardSquares/BoardSquares';
import { CastlingPicker } from './elements/CastlingPicker/CastlingPicker';
import { editFen } from './shared/editFen/editFen';
import { PiecePalette } from './elements/PiecePalette/PiecePalette';
import { pieceOn } from './shared/pieceOn/pieceOn';
import { PIECES } from '../../../../../../../../../../shared/pieces/pieces.constants';
import { readPlacement } from '../../../../../../../../../../shared/readPlacement/readPlacement';
import type { Side } from '../../../../../../../../../../shared/Side/Side';
import { STANDARD_FEN } from '../../shared/standardFen/standardFen.constants';
import { TurnPicker } from './elements/TurnPicker/TurnPicker';
import { usePieceSetup } from './elements/usePieceSetup/usePieceSetup';
import { useSetupDrag } from './elements/useSetupDrag/useSetupDrag';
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
  const { board, dragged, squareAt, grab, pointerProps } = useSetupDrag({
    files,
    ranks,
    onLift: setup.letGo,
    onDrop: ({ symbol, from }, to) => {
      if (from || to) setup.put(symbol, { from, to });
    },
  });
  const pieces = [...readPlacement(fen)]
    .map(([square, piece], id) => ({ id, square, piece }))
    .filter(({ square }) => square !== dragged?.from);

  return (
    <section
      className="start-position-editor"
      aria-labelledby={titleId}
      onPointerMove={pointerProps.onPointerMove}
      onPointerUp={pointerProps.onPointerUp}
      onPointerCancel={pointerProps.onPointerCancel}
    >
      <h3 id={titleId} className="start-position-editor-title">
        Set up the position
      </h3>
      <div
        ref={board}
        className="start-position-editor-board"
        onPointerDown={(event) => {
          const from = squareAt(event);
          const symbol = from && pieceOn(fen, from);
          if (symbol) grab(event, { symbol, from });
        }}
      >
        <BoardSquares
          files={files}
          ranks={ranks}
          pieces={pieces}
          selected={setup.selected}
          showHints
          draggablePieces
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
        <PiecePalette
          side={side}
          tool={setup.tool}
          onTap={setup.tapTool}
          onGrab={(event, symbol) => grab(event, { symbol })}
        />
      </div>
      <div className="start-position-editor-actions">
        <button
          type="button"
          className="start-position-editor-action"
          onClick={() => onChange(editFen(fen, EMPTY))}
        >
          Clear board
        </button>
        <button
          type="button"
          className="start-position-editor-action"
          onClick={() => onChange(STANDARD_FEN)}
        >
          Reset
        </button>
      </div>
      <div className="start-position-editor-rules">
        <TurnPicker
          turn={fen.split(' ')[1]}
          onChange={(turn) => onChange(editFen(fen, { turn }))}
        />
        <CastlingPicker
          fen={fen}
          onChange={(castling) => onChange(editFen(fen, { castling }))}
        />
      </div>
      {dragged && (
        <img
          className="start-position-editor-dragged"
          src={PIECES[dragged.symbol].image}
          alt=""
        />
      )}
    </section>
  );
}
