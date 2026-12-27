import { Side } from '../../../../../shared/Side/Side';
import { LineBoard } from './LineBoard';
import { useSteps } from './useSteps';

const LINE = 'e4 e5 Nf3 Nc6 Bc4 Bc5 O-O Nf6 d3 d6'.split(' ');
const HOLDS = [
  900,
  ...LINE.map((_, i) => (i === LINE.length - 1 ? 4500 : 1000)),
];
const GOALS = [
  { text: 'A pawn in the centre', ply: 1 },
  { text: 'Knight and bishop out', ply: 5 },
  { text: 'King castled', ply: 7 },
];

export function OnePieceDemo() {
  const ply = useSteps(HOLDS, LINE.length);
  return (
    <figure className="why-demo">
      <LineBoard line={LINE.slice(0, ply).join(' ')} side={Side.White} />
      <figcaption>
        <ul className="why-goals">
          {GOALS.map((goal) => (
            <li key={goal.text} data-done={ply >= goal.ply}>
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <circle cx="8" cy="8" r="7" />
                <path d="m4.8 8.3 2.2 2.2 4.2-4.6" />
              </svg>
              {goal.text}
            </li>
          ))}
        </ul>
      </figcaption>
    </figure>
  );
}
