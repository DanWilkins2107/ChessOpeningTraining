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
  { name: 'Play a line', text: 'We play your opponent. You play your moves.' },
  {
    name: 'Swap sides',
    text: 'Now you play your opponent, to see what they’re up to.',
  },
  {
    name: 'Find every reply',
    text: 'Play each move they could try from one position.',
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
const AGAIN = 'You missed c3 last time, so here it is again.';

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
  const { mode, moves, marks, note } = FRAMES[at];

  useEffect(() => {
    if (still || !seen) return;
    const timer = setTimeout(
      () => setAt((at + 1) % FRAMES.length),
      FRAMES[at].ms,
    );
    return () => clearTimeout(timer);
  }, [at, seen, still]);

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
          {MODES.map(({ name, text }, i) => (
            <li key={name}>
              <button
                type="button"
                className="train-mode"
                aria-pressed={i === mode}
                onClick={() => setAt(still ? endOf(i) : firstOf(i))}
              >
                <strong>{name}</strong>
                <span>{i === mode && note ? note : text}</span>
              </button>
            </li>
          ))}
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
