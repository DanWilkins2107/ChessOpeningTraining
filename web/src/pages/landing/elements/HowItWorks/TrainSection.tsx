import { useEffect, useMemo, useState } from 'react';
import { Board } from '../../../../elements/Board/Board';
import { linePosition } from '../../../../shared/linePosition/linePosition';
import { prefersReducedMotion } from '../../../../shared/prefersReducedMotion/prefersReducedMotion';
import { Side } from '../../../../shared/Side/Side';
import { useInView } from './useInView';
import './TrainSection.css';

type Mark = { square: string; right: boolean };
type Frame = {
  mode: number;
  moves: string;
  ms: number;
  marks: Mark[];
  // Replaces the mode's text, when a missed move comes back.
  note?: string;
};

const MODES = [
  {
    name: 'Play a line',
    text: 'Repeat your moves until you understand their patterns and can carry them over to real games.',
  },
  {
    name: 'Train your opponent’s moves',
    text: 'Know what your opponent should play too, so you can tell when they make a different move.',
  },
  {
    name: 'Know your opponent’s options',
    text: 'Know how the game could go ahead of time, so it’s easier to calculate ahead when you play.',
  },
];

const frame = (
  mode: number,
  moves: string,
  ms: number,
  right: string[] = [],
  wrong: string[] = [],
  note?: string,
): Frame => ({
  mode,
  moves,
  ms,
  marks: [
    ...right.map((square) => ({ square, right: true })),
    ...wrong.map((square) => ({ square, right: false })),
  ],
  note,
});

const KNIGHT = 'e4 e5 Nf3';
const ITALIAN = `${KNIGHT} Nc6 Bc4`;
const AGAIN =
  'You missed c3 last time, so here it is again. It keeps coming back until it sticks.';

const FRAMES = [
  // A mark always means a move you played. The first c3 is missed.
  frame(0, ITALIAN, 1200),
  frame(0, `${ITALIAN} Bc5`, 1500),
  frame(0, `${ITALIAN} Bc5 Nc3`, 1500, [], ['c3']),
  frame(0, `${ITALIAN} Bc5`, 900),
  frame(0, `${ITALIAN} Bc5 c3`, 1300, ['c3']),
  frame(0, `${ITALIAN} Bc5 c3 Nf6`, 1200),
  frame(0, `${ITALIAN} Bc5 c3 Nf6 d3`, 1800, ['d3']),

  frame(1, 'e4', 1300),
  frame(1, 'e4 e5', 1100, ['e5']),
  frame(1, KNIGHT, 1100),
  frame(1, `${KNIGHT} Nc6`, 1100, ['c6']),
  frame(1, ITALIAN, 1100),
  frame(1, `${ITALIAN} Bc5`, 1800, ['c5']),

  frame(2, KNIGHT, 1300),
  frame(2, `${KNIGHT} Nc6`, 1100, ['c6']),
  frame(2, KNIGHT, 600, ['c6']),
  frame(2, `${KNIGHT} Nf6`, 1100, ['c6', 'f6']),
  frame(2, KNIGHT, 600, ['c6', 'f6']),
  frame(2, `${KNIGHT} d6`, 2000, ['c6', 'f6', 'd6']),

  frame(0, ITALIAN, 1400, [], [], AGAIN),
  frame(0, `${ITALIAN} Bc5`, 1500, [], [], AGAIN),
  frame(0, `${ITALIAN} Bc5 c3`, 2600, ['c3'], [], AGAIN),
];

const firstOf = (mode: number) => FRAMES.findIndex((f) => f.mode === mode);
const nextAt = (at: number, held: boolean) => {
  const next = (at + 1) % FRAMES.length;
  const { mode } = FRAMES[at];
  return held && FRAMES[next].mode !== mode ? firstOf(mode) : next;
};
// Each mode's finished board, for when nothing should move.
const endOf = (mode: number) =>
  FRAMES.findIndex((f, i) => i > firstOf(mode) && f.mode !== mode) - 1;

// The corner of the square, so the piece stays clear.
const markPosition = (square: string) => ({
  left: `${(square.charCodeAt(0) - 96) * 12.5}%`,
  top: `${(8 - Number(square[1])) * 12.5}%`,
});

export function TrainSection() {
  const { ref, seen } = useInView<HTMLDivElement>();
  const [still] = useState(prefersReducedMotion);
  const [at, setAt] = useState(still ? endOf(0) : 0);
  // Once you open one yourself it stays open, so you can read it.
  const [held, setHeld] = useState(false);
  const { mode, moves, marks, note } = FRAMES[at];

  useEffect(() => {
    if (still || !seen) return;
    const timer = setTimeout(() => setAt(nextAt(at, held)), FRAMES[at].ms);
    return () => clearTimeout(timer);
  }, [at, held, seen, still]);

  const position = useMemo(() => linePosition(moves.split(' ')), [moves]);

  return (
    <section className="train-section">
      <div className="train-section-text">
        <h2>Train it</h2>
        <p>
          Three ways to practise your moves. The ones you miss come back more
          often.
        </p>
        <ul className="train-modes">
          {MODES.map(({ name, text }, i) => {
            const open = i === mode;
            const shown = open && note ? note : text;
            return (
              <li key={name} className="train-mode" data-open={open}>
                <h3>
                  <button
                    type="button"
                    aria-expanded={open}
                    onClick={() => {
                      setHeld(true);
                      if (!open) setAt(still ? endOf(i) : firstOf(i));
                    }}
                  >
                    {name}
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="m6 9 6 6 6-6" />
                    </svg>
                  </button>
                </h3>
                <div className="train-mode-body" aria-hidden={!open}>
                  <p key={shown}>{shown}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
      {/* Only a picture of the board, so nothing in it takes focus. */}
      <div ref={ref} className="train-board" data-at={at} inert>
        <Board
          position={position}
          orientation={Side.White}
          animatePieces
          showMoveHints={false}
        >
          {marks.map(({ square, right }) => (
            <span
              key={`${square} ${right}`}
              className="train-mark"
              style={markPosition(square)}
            >
              <svg viewBox="0 0 16 16">
                <path
                  d={right ? 'M4 8.5 7 11.5 12 5' : 'M5 5 11 11M11 5 5 11'}
                />
              </svg>
            </span>
          ))}
        </Board>
      </div>
    </section>
  );
}
