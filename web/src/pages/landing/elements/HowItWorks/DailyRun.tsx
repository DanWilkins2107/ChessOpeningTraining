import type { CSSProperties } from 'react';
import { Board } from '../../../../elements/Board/Board';
import { linePosition } from '../../../../shared/linePosition/linePosition';
import { Side } from '../../../../shared/Side/Side';
import './DailyRun.css';
import { useInView } from './useInView';

const line = (name: string, side: Side, moves: string, right = true) => ({
  name,
  side,
  right,
  position: linePosition(moves.split(' ')),
});

const LINES = [
  line('Italian Game', Side.White, 'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3'),
  line('Caro-Kann', Side.Black, 'e4 c6 d4 d5 e5 Bf5'),
  line('Scotch Game', Side.White, 'e4 e5 Nf3 Nc6 d4 exd4 Nxd4'),
  line(
    'Slav Defence',
    Side.Black,
    'd4 d5 c4 c6 Nf3 Nf6 Nc3 dxc4 a4 Bf5',
    false,
  ),
  line('Alapin Sicilian', Side.White, 'e4 c5 c3 d5 exd5 Qxd5 d4'),
  line('French Advance', Side.White, 'e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3'),
  line('Caro-Kann', Side.Black, 'e4 c6 Nc3 d5 Nf3 Bg4'),
  line(
    'Scotch Game',
    Side.White,
    'e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Nf6 Nxc6 bxc6 e5',
  ),
  line('Vienna Game', Side.White, 'e4 e5 Nc3 Nf6 f4 d5 fxe5 Nxe4 Nf3', false),
  line('Slav Defence', Side.Black, 'd4 d5 c4 c6 Nc3 Nf6 e3 e6'),
];
const MARK_START_MS = 500;
const MARK_EVERY_MS = 280;

// Ten lines from the visitor's trees, marked one at a time.
export function DailyRun() {
  const { ref, seen } = useInView<HTMLDivElement>();
  return (
    <div
      ref={ref}
      className="daily-run"
      data-seen={seen}
      role="img"
      aria-label="A daily test of ten opening lines, with 8 of 10 right"
    >
      <div className="daily-run-lines" inert>
        {LINES.map(({ name, side, right, position }, i) => (
          <div
            key={i}
            className="daily-run-line"
            data-right={right}
            style={
              {
                '--delay': `${MARK_START_MS + i * MARK_EVERY_MS}ms`,
              } as CSSProperties
            }
          >
            <div className="daily-run-board">
              <Board
                position={position}
                orientation={side}
                animatePieces={false}
                showMoveHints={false}
              />
              <span className="daily-run-mark">{right ? '✓' : '✕'}</span>
            </div>
            <span className="daily-run-name">{name}</span>
          </div>
        ))}
      </div>
      <p
        className="daily-run-score"
        style={
          {
            '--delay': `${MARK_START_MS + LINES.length * MARK_EVERY_MS}ms`,
          } as CSSProperties
        }
      >
        8 of 10 today
      </p>
    </div>
  );
}
