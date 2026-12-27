import { Side } from '../../../../../shared/Side/Side';
import { LineBoard } from './LineBoard';
import { useSteps } from './useSteps';

const LINE = 'e4 e5 Qh5 Nc6 Bc4 g6 Qf3 Nf6'.split(' ');
const HOLDS = [1400, 2400, 1700, 2600, 1700, 2600, 5500];
const ROUNDS = [
  { threat: 'Queen out, after your e5 pawn', reply: 'Knight guards it' },
  { threat: 'Bishop joins in: mate on f7 next', reply: 'Pawn kicks the queen' },
  { threat: 'Queen lines up mate again', reply: 'Knight shuts the door' },
];
// Board squares from Black's side: h1 is the top left.
const ARROWS: Record<number, [number, number, number, number][]> = {
  1: [[0, 4, 3, 4]],
  3: [
    [0, 4, 2, 6],
    [5, 3, 2, 6],
  ],
  5: [
    [2, 2, 2, 6],
    [5, 3, 2, 6],
  ],
};

export function QueenAttackDemo() {
  const step = useSteps(HOLDS, HOLDS.length - 1);
  const arrows = ARROWS[step] ?? [];
  return (
    <figure className="why-demo">
      <div className="why-attack-board">
        <LineBoard line={LINE.slice(0, step + 2).join(' ')} side={Side.Black} />
        <svg viewBox="0 0 8 8" aria-hidden="true" key={step}>
          <marker
            id="why-threat"
            viewBox="0 0 4 4"
            refX="1.5"
            refY="2"
            markerWidth="2.6"
            markerHeight="2.6"
            orient="auto"
          >
            <path d="M0 0 4 2 0 4Z" />
          </marker>
          {arrows.map(([x1, y1, x2, y2]) => {
            const length = Math.hypot(x2 - x1, y2 - y1);
            const [dx, dy] = [(x2 - x1) / length, (y2 - y1) / length];
            return (
              <line
                key={`${x1}${y1}`}
                x1={x1 + 0.5 + dx * 0.4}
                y1={y1 + 0.5 + dy * 0.4}
                x2={x2 + 0.5 - dx * 0.35}
                y2={y2 + 0.5 - dy * 0.35}
                markerEnd="url(#why-threat)"
              />
            );
          })}
        </svg>
      </div>
      <figcaption>
        <ol className="why-rounds">
          {ROUNDS.map(({ threat, reply }, i) => (
            <li key={threat}>
              <span data-shown={step >= i * 2 + 1}>
                <b>{LINE[i * 2 + 2]}</b> {threat}
              </span>
              <span className="why-reply" data-shown={step >= i * 2 + 2}>
                <b>{LINE[i * 2 + 3]}</b> {reply}
              </span>
            </li>
          ))}
        </ol>
      </figcaption>
    </figure>
  );
}
