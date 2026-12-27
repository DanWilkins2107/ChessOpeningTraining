import { Chess } from 'chess.ts';
import { useEffect, useId, useRef, useState } from 'react';
import type { PointerEvent } from 'react';
import { Button } from '../../../../../../../../../../shared/Button/Button';
import { ErrorMessage } from '../../../../../../../../../../shared/ErrorMessage/ErrorMessage';
import { PIECES } from '../../../../../../../../../../shared/pieces/pieces.constants';
import { Side } from '../../../../../../../../../../shared/Side/Side';
import { BoardPieces } from '../../../../../../../../../../elements/Board/elements/LoadedBoard/elements/BoardPieces/BoardPieces';
import { BoardSquares } from '../../../../../../../../../../elements/Board/elements/LoadedBoard/elements/BoardSquares/BoardSquares';
import { FILES } from '../../../../../../../../../../shared/files/files.constants';
import { DeleteIcon } from '../../../../../../../../../MoveTree/elements/MoveTreeDetails/elements/SavedMoveTreeEditor/elements/MoveTreeEditor/elements/EditingTools/elements/DeleteIcon/DeleteIcon';
import { startFenError } from '../startFenError/startFenError';
import './StartPositionEditor.css';

const NORMAL_FEN = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
const RANKS = [8, 7, 6, 5, 4, 3, 2, 1];
const PALETTE = {
  [Side.White]: ['K', 'Q', 'R', 'B', 'N', 'P'],
  [Side.Black]: ['k', 'q', 'r', 'b', 'n', 'p'],
};
const DRAG_THRESHOLD_PX = 4;

type Placement = Map<string, string>;
type Turn = 'w' | 'b';
type Held = { symbol: string; from?: string; x: number; y: number };

const turnOf = (fen: string): Turn => (fen.split(' ')[1] === 'b' ? 'b' : 'w');

function readBoard(fen: string): Placement {
  const placement: Placement = new Map();
  for (const [index, row] of fen.split(' ')[0].split('/').entries()) {
    let file = 0;
    for (const symbol of row) {
      if (/\d/.test(symbol)) file += Number(symbol);
      else placement.set(`${FILES[file++]}${8 - index}`, symbol);
    }
  }
  return placement;
}

const CASTLING = [
  { right: 'K', king: 'e1', rook: 'h1', color: 'White', way: 'Kingside' },
  { right: 'Q', king: 'e1', rook: 'a1', color: 'White', way: 'Queenside' },
  { right: 'k', king: 'e8', rook: 'h8', color: 'Black', way: 'Kingside' },
  { right: 'q', king: 'e8', rook: 'a8', color: 'Black', way: 'Queenside' },
];

// Castling needs the king and rook on their home squares.
function possibleCastling(placement: Placement) {
  return CASTLING.filter(({ king, rook, color }) => {
    const white = color === 'White';
    return (
      placement.get(king) === (white ? 'K' : 'k') &&
      placement.get(rook) === (white ? 'R' : 'r')
    );
  }).map(({ right }) => right);
}

// Every castling move that's possible, less the ones turned off.
const castlingOf = (placement: Placement, off: string[]) =>
  possibleCastling(placement)
    .filter((right) => !off.includes(right))
    .join('') || '-';

const castlingOffIn = (fen: string) =>
  possibleCastling(readBoard(fen)).filter(
    (right) => !fen.split(' ')[2].includes(right),
  );

function writeFen(placement: Placement, turn: Turn, off: string[]) {
  const rows = RANKS.map((rank) =>
    FILES.map((file) => placement.get(`${file}${rank}`) ?? '1')
      .join('')
      .replace(/1+/g, (gap) => String(gap.length)),
  );
  return `${rows.join('/')} ${turn} ${castlingOf(placement, off)} - 0 1`;
}

type StartPositionEditorProps = {
  // Empty for the normal start position.
  startFen: string;
  side: Side;
  titleId: string;
  onDone: (startFen: string) => void;
  onClose: () => void;
};

export function StartPositionEditor({
  startFen,
  side,
  titleId,
  onDone,
  onClose,
}: StartPositionEditorProps) {
  const ids = useId();
  const title = useRef<HTMLHeadingElement>(null);
  const boardBox = useRef<HTMLDivElement>(null);
  const [fen, setFen] = useState(startFen || NORMAL_FEN);
  const [placement, setPlacement] = useState(() => readBoard(fen));
  const [turn, setTurn] = useState(turnOf(fen));
  const [castlingOff, setCastlingOff] = useState(() => castlingOffIn(fen));
  const [showFen, setShowFen] = useState(false);
  const [error, setError] = useState<string>();
  // What a tap on the board does: place this piece, or remove one ('bin').
  const [tool, setTool] = useState<string>();
  const [selected, setSelected] = useState<string>();
  const grip = useRef<Held | null>(null);
  const [dragged, setDragged] = useState<Held>();

  // Focus was on the button this replaced.
  useEffect(() => title.current?.focus(), []);

  const files = side === Side.White ? FILES : [...FILES].reverse();
  const ranks = side === Side.White ? RANKS : [...RANKS].reverse();
  const other = side === Side.White ? Side.Black : Side.White;

  function change(next: Placement, nextTurn = turn, off = castlingOff) {
    setPlacement(next);
    setTurn(nextTurn);
    setCastlingOff(off);
    setFen(writeFen(next, nextTurn, off));
    setError(undefined);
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

  function typeFen(text: string) {
    setFen(text);
    setError(undefined);
    setSelected(undefined);
    const typed = text.trim();
    if (!new Chess().validateFen(typed).valid) return;
    setPlacement(readBoard(typed));
    setTurn(turnOf(typed));
    setCastlingOff(castlingOffIn(typed));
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

  function done() {
    const problem = startFenError(fen);
    if (problem) {
      setError(problem);
      return;
    }
    // A typed FEN can allow castling the pieces don't.
    const fields = fen.trim().split(' ');
    fields[2] = castlingOf(placement, castlingOff);
    const checked = fields.join(' ');
    onDone(checked === NORMAL_FEN ? '' : checked);
  }

  const possible = possibleCastling(placement);

  const palette = (color: Side) => (
    <div className="start-position-palette">
      {PALETTE[color].map((symbol) => (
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
    </div>
  );

  const pieces = [...placement]
    .filter(([square]) => square !== dragged?.from)
    .map(([square, symbol]) => ({
      id: FILES.indexOf(square[0]) * 8 + Number(square[1]),
      square,
      piece: PIECES[symbol],
    }));

  return (
    <div
      className="start-position"
      onKeyDown={(event) => {
        if (event.key !== 'Escape') return;
        // Or the browser goes on to close the whole modal.
        event.preventDefault();
        onClose();
      }}
    >
      <div className="start-position-heading">
        <h2
          ref={title}
          tabIndex={-1}
          id={titleId}
          className="start-position-title"
        >
          Start position
        </h2>
        <p className="start-position-hint">
          Drag pieces on or off the board, or tap a piece and then a square.
        </p>
      </div>

      <div
        className="start-position-editor"
        onPointerDown={pickUp}
        onPointerMove={drag}
        onPointerUp={drop}
        onPointerCancel={letGo}
      >
        {palette(other)}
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
        {palette(side)}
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
        <div className="start-position-actions">
          <button
            type="button"
            className="start-position-action"
            aria-pressed={tool === 'bin'}
            onClick={() => tapTool('bin')}
          >
            <DeleteIcon className="start-position-bin" />
            Remove
          </button>
          <button
            type="button"
            className="start-position-action"
            onClick={() => change(new Map(), turn, [])}
          >
            Clear
          </button>
          <button
            type="button"
            className="start-position-action"
            onClick={() => change(readBoard(NORMAL_FEN), 'w', [])}
          >
            Reset
          </button>
        </div>
        <div className="start-position-fen">
          <button
            type="button"
            className="start-position-fen-toggle"
            aria-expanded={showFen}
            onClick={() => setShowFen(!showFen)}
          >
            {showFen ? 'Hide FEN' : 'Use a FEN instead'}
          </button>
          {showFen && (
            <textarea
              aria-label="FEN"
              rows={2}
              spellCheck={false}
              autoComplete="off"
              autoFocus
              value={fen}
              onFocus={(event) => event.target.select()}
              onChange={(event) =>
                typeFen(event.target.value.replace(/\n/g, ' '))
              }
            />
          )}
        </div>
      </div>

      <div className="start-position-footer">
        {error && <ErrorMessage>{error}</ErrorMessage>}
        <div className="start-position-buttons">
          <Button disabled={false} variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button disabled={false} onClick={done}>
            Done
          </Button>
        </div>
      </div>
    </div>
  );
}
