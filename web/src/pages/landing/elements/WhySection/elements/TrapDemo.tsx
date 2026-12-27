import { Board } from '../../../../../elements/Board/Board';
import { linePosition } from '../../../../../shared/linePosition/linePosition';
import { Side } from '../../../../../shared/Side/Side';
import { useSteps } from './useSteps';

const TRAP = 'e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5'.split(' ');
const FALLS = 'Nxd5 Nxf7 Kxf7 Qf3+'.split(' ');
const ANSWERS = 'Na5 Bb5+ c6 dxc6 bxc6'.split(' ');

type Way = 'falls' | 'answers';
type Step = { line: string[]; hold: number; way: Way; arrow?: string };

const springs = (way: Way): Step[] => [
  { line: TRAP.slice(0, 6), hold: 1000, way },
  { line: TRAP.slice(0, 7), hold: 1700, way, arrow: 'g5f7' },
  { line: TRAP.slice(0, 8), hold: 800, way },
  { line: TRAP, hold: 1500, way },
];
const plays = (way: Way, moves: string[], arrows: Record<string, string>) =>
  moves.map((san, i) => ({
    line: [...TRAP, ...moves.slice(0, i + 1)],
    hold: i === moves.length - 1 ? 4000 : 1400,
    way,
    arrow: arrows[san],
  }));

const STEPS: Step[] = [
  ...springs('falls'),
  ...plays('falls', FALLS, { 'Qf3+': 'f3f7' }),
  ...springs('answers'),
  ...plays('answers', ANSWERS, { Na5: 'a5c4' }),
];
const HOLDS = STEPS.map((step) => step.hold);
const POSITIONS = STEPS.map((step) => linePosition(step.line));

const WAYS = [
  {
    way: 'falls',
    when: 'Before',
    move: '5…Nxd5',
    text: 'Looks natural. Then 6.Nxf7 drags your king out.',
  },
  {
    way: 'answers',
    when: 'After training',
    move: '5…Na5',
    text: 'Hits the bishop first. Your king stays put.',
  },
];

// Seen from Black's side, so both axes run backwards.
function Arrow({ move }: { move: string }) {
  const [x1, y1, x2, y2] = [0, 1, 2, 3].map((i) =>
    i % 2 === 0 ? 104.5 - move.charCodeAt(i) : Number(move[i]) - 0.5,
  );
  const angle = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI;
  const length = Math.hypot(x2 - x1, y2 - y1);
  return (
    <g transform={`translate(${x1} ${y1}) rotate(${angle})`}>
      <path d={`M.35 0H${length - 0.3}`} />
      <path d={`m${length - 0.32}-.2 .34.2-.34.2z`} />
    </g>
  );
}

export function TrapDemo() {
  const step = useSteps(HOLDS, STEPS.length - 1);
  const { way, arrow } = STEPS[step];
  return (
    <figure className="why-demo why-trap">
      <Board
        position={POSITIONS[step]}
        orientation={Side.Black}
        animatePieces
        showMoveHints={false}
      >
        {arrow && (
          <svg
            className="why-trap-arrow"
            viewBox="0 0 8 8"
            aria-hidden="true"
            data-arrow={arrow}
          >
            <Arrow move={arrow} />
          </svg>
        )}
      </Board>
      <figcaption>
        {WAYS.map(({ way: name, when, move, text }) => (
          <p key={name} data-now={way === name} data-way={name}>
            <small>{when}</small>
            <b>{move}</b>
            {text}
          </p>
        ))}
      </figcaption>
    </figure>
  );
}
