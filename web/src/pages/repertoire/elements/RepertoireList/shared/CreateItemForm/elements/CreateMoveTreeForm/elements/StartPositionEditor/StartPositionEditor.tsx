import { useId, useRef, useState } from 'react';
import type { PointerEvent } from 'react';
import { PIECES } from '../../../../../../../../../../shared/pieces/pieces.constants';
import { Side } from '../../../../../../../../../../shared/Side/Side';
import { BoardPieces } from '../../../../../../../../../../elements/Board/elements/LoadedBoard/elements/BoardPieces/BoardPieces';
import { BoardSquares } from '../../../../../../../../../../elements/Board/elements/LoadedBoard/elements/BoardSquares/BoardSquares';
import { FILES } from '../../../../../../../../../../shared/files/files.constants';
import { DeleteIcon } from '../../../../../../../../../MoveTree/elements/MoveTreeDetails/elements/SavedMoveTreeEditor/elements/MoveTreeEditor/elements/EditingTools/elements/DeleteIcon/DeleteIcon';
import {
  CASTLING,
  castlingOffIn,
  NORMAL_FEN,
  possibleCastling,
  RANKS,
  readBoard,
  turnOf,
  writeFen,
} from './startPosition';
import type { Placement } from './startPosition';
import './StartPositionEditor.css';

const PALETTE = {
  [Side.White]: ['K', 'Q', 'R', 'B', 'N', 'P'],
  [Side.Black]: ['k', 'q', 'r', 'b', 'n', 'p'],
};
const DRAG_THRESHOLD_PX = 4;

type Held = { symbol: string; from?: string; x: number; y: number };

type StartPositionEditorProps = {
  fen: string;
  side: Side;
  onChange: (fen: string) => void;
};

export function StartPositionEditor({
  fen,
  side,
  onChange: setFen,
}: StartPositionEditorProps) {
  const ids = useId();
  const boardBox = useRef<HTMLDivElement>(null);
  const [placement, setPlacement] = useState(() => readBoard(fen));
  const [turn, setTurn] = useState(turnOf(fen));
  const [castlingOff, setCastlingOff] = useState(() => castlingOffIn(fen));
  // What a tap on the board does: place this piece, or remove one ('bin').
  const [tool, setTool] = useState<string>();
  const [selected, setSelected] = useState<string>();
  const grip = useRef<Held | null>(null);
  const [dragged, setDragged] = useState<Held>();

  const files = side === Side.White ? FILES : [...FILES].reverse();
  const ranks = side === Side.White ? RANKS : [...RANKS].reverse();

  function change(next: Placement, nextTurn = turn, off = castlingOff) {
    setPlacement(next);
    setTurn(nextTurn);
    setCastlingOff(off);
    setFen(writeFen(next, nextTurn, off));
    setSelected(undefined);
  }

  function put(symbol: string, to?: string, from?: string) {
    const next = new Map(placement);
    if (from) next.delete(from);
    if (to) {
      // Only one king each, so placing another moves it.
      if (symbol === 'K' || symbol === 'k') {
        for (const [square, piece] of placement) {
          if (piece === symbol) next.delete(square);
        }
      }
      next.set(to, symbol);
    }
    change(next);
  }

  function tapSquare(square: string) {
    const piece = placement.get(square);
    if (tool === 'bin') {
      if (piece) put(piece, undefined, square);
    } else if (tool) {
      if (piece === tool) put(tool, undefined, square);
      else put(tool, square);
    } else if (selected) {
      if (selected === square) setSelected(undefined);
      else put(placement.get(selected)!, square, selected);
    } else if (piece) setSelected(square);
  }

  function tapTool(next: string) {
    if (next === 'bin' && selected) {
      put(placement.get(selected)!, undefined, selected);
      return;
    }
    setSelected(undefined);
    setTool(tool === next ? undefined : next);
  }

  function squareAt(event: PointerEvent) {
    const rect = boardBox.current!.getBoundingClientRect();
    const column = Math.floor(((event.clientX - rect.left) / rect.width) * 8);
    const row = Math.floor(((event.clientY - rect.top) / rect.height) * 8);
    const file = files[column];
    const rank = ranks[row];
    return file && rank ? `${file}${rank}` : undefined;
  }

  function pickUp(event: PointerEvent<HTMLElement>) {
    if (event.button !== 0) return;
    const { clientX: x, clientY: y } = event;
    const symbol =
      event.target instanceof Element
        ? event.target.closest('[data-symbol]')?.getAttribute('data-symbol')
        : undefined;
    if (symbol) {
      grip.current = { symbol, x, y };
      return;
    }
    const from = squareAt(event);
    const piece = from && placement.get(from);
    if (piece) grip.current = { symbol: piece, from, x, y };
  }

  function drag(event: PointerEvent<HTMLElement>) {
    const held = grip.current;
    if (!held) return;
    const { clientX: x, clientY: y } = event;
    if (!dragged) {
      if (Math.hypot(x - held.x, y - held.y) < DRAG_THRESHOLD_PX) return;
      // Also stops a click following on whatever is underneath.
      event.currentTarget.setPointerCapture(event.pointerId);
      setTool(undefined);
      setSelected(undefined);
    }
    setDragged({ ...held, x, y });
  }

  function letGo() {
    grip.current = null;
    setDragged(undefined);
  }

  function drop(event: PointerEvent<HTMLElement>) {
    letGo();
    if (!dragged) return;
    const to = squareAt(event);
    if (to || dragged.from) put(dragged.symbol, to, dragged.from);
  }

  const possible = possibleCastling(placement);

  const palette = [side, side === Side.White ? Side.Black : Side.White].flatMap(
    (color) => PALETTE[color],
  );

  const pieces = [...placement]
    .filter(([square]) => square !== dragged?.from)
    .map(([square, symbol]) => ({
      id: FILES.indexOf(square[0]) * 8 + Number(square[1]),
      square,
      piece: PIECES[symbol],
    }));

  return (
    <>
      <div
        className="start-position-editor"
        onPointerDown={pickUp}
        onPointerMove={drag}
        onPointerUp={drop}
        onPointerCancel={letGo}
      >
        <div ref={boardBox} className="start-position-board">
          <BoardSquares
            files={files}
            ranks={ranks}
            pieces={pieces}
            selected={selected}
            showHints
            onSquareClick={tapSquare}
          />
          <BoardPieces
            files={files}
            ranks={ranks}
            pieces={pieces}
            animate={false}
          />
        </div>
        <div className="start-position-palette">
          {palette.map((symbol) => (
            <button
              key={symbol}
              type="button"
              className="start-position-tool"
              data-symbol={symbol}
              aria-label={`Place ${PIECES[symbol].name}`}
              aria-pressed={tool === symbol}
              onClick={() => tapTool(symbol)}
            >
              <img src={PIECES[symbol].image} alt="" draggable={false} />
            </button>
          ))}
          <button
            type="button"
            className="start-position-tool start-position-remove"
            aria-label="Remove a piece"
            title="Remove a piece"
            aria-pressed={tool === 'bin'}
            onClick={() => tapTool('bin')}
          >
            <DeleteIcon className="start-position-bin" />
          </button>
        </div>
        <div className="start-position-actions">
          <button
            type="button"
            className="start-position-action"
            onClick={() => change(new Map(), turn, [])}
          >
            Clear board
          </button>
          <button
            type="button"
            className="start-position-action"
            onClick={() => change(readBoard(NORMAL_FEN), 'w', [])}
          >
            Reset
          </button>
        </div>
        {dragged && (
          <img
            className="start-position-dragged"
            src={PIECES[dragged.symbol].image}
            alt=""
            style={{ left: dragged.x, top: dragged.y }}
          />
        )}
      </div>

      <div className="start-position-controls">
        <fieldset className="start-position-turn">
          <legend>Next to move</legend>
          {(['w', 'b'] as const).map((value) => (
            <label key={value}>
              <input
                type="radio"
                name={`${ids}turn`}
                checked={turn === value}
                onChange={() => change(placement, value)}
              />
              {value === 'w' ? 'White' : 'Black'}
            </label>
          ))}
        </fieldset>
        <fieldset className="start-position-castling">
          <legend>Castling allowed</legend>
          {['White', 'Black'].map((color) => (
            <div key={color} className="start-position-castling-row">
              <span>{color}</span>
              {CASTLING.filter((option) => option.color === color).map(
                ({ right, way }) => (
                  <label key={right}>
                    <input
                      type="checkbox"
                      aria-label={`${color} ${way.toLowerCase()}`}
                      disabled={!possible.includes(right)}
                      checked={
                        possible.includes(right) && !castlingOff.includes(right)
                      }
                      onChange={(event) =>
                        change(
                          placement,
                          turn,
                          event.target.checked
                            ? castlingOff.filter((off) => off !== right)
                            : [...castlingOff, right],
                        )
                      }
                    />
                    {way}
                  </label>
                ),
              )}
            </div>
          ))}
        </fieldset>
      </div>
    </>
  );
}
