import { PIECES } from '../../../../../shared/pieces/pieces.constants';
import { useSteps } from './useSteps';

// A middlegame on purpose: this version isn't about any one part of chess.
const SQUARES = '3r2k1/1p3ppp/p1n1p3/2q5/4N3/1PB1Q1P1/P4P1P/3R2K1'
  .replaceAll('/', '')
  .replace(/\d/g, (n) => ' '.repeat(Number(n)))
  .split('');
const OCCUPIED = SQUARES.flatMap((piece, i) => (piece === ' ' ? [] : [i]));
// Scattered, so the board fades all over rather than from one corner.
const FADE_ORDER = OCCUPIED.map((_, i) => OCCUPIED[(i * 7) % OCCUPIED.length]);

const WHEN = ['Today', '3 days', '1 week', '2 weeks', '1 month'];
// How many pieces each board has lost. Practising brings them back, and fewer
// go missing each time.
const STEPS = [
  { when: 0, once: 0, trained: 0, hold: 1800 },
  { when: 1, once: 5, trained: 4, hold: 1500 },
  { when: 1, once: 5, trained: 0, practised: true, hold: 1300 },
  { when: 2, once: 10, trained: 3, hold: 1500 },
  { when: 2, once: 10, trained: 0, practised: true, hold: 1300 },
  { when: 3, once: 14, trained: 1, hold: 1500 },
  { when: 3, once: 14, trained: 0, practised: true, hold: 1300 },
  { when: 4, once: 16, trained: 0, hold: 4500 },
];
const HOLDS = STEPS.map(({ hold }) => hold);

function MemoryBoard({ lost }: { lost: number }) {
  const gone = FADE_ORDER.slice(0, lost);
  return (
    <span className="why-mini" aria-hidden="true">
      {SQUARES.map((piece, square) => (
        <span
          key={square}
          data-dark={(Math.floor(square / 8) + square) % 2 === 1}
        >
          {piece !== ' ' && (
            <img
              src={PIECES[piece].image}
              alt=""
              data-gone={gone.includes(square)}
            />
          )}
        </span>
      ))}
    </span>
  );
}

export function RememberDemo() {
  const { when, once, trained, practised } =
    STEPS[useSteps(HOLDS, STEPS.length - 1)];
  return (
    <figure className="why-demo why-demo-wide">
      <div className="why-memory">
        <div>
          <p>Read it once</p>
          <MemoryBoard lost={once} />
        </div>
        <div data-practised={practised}>
          <p>Practise it</p>
          <MemoryBoard lost={trained} />
        </div>
      </div>
      <ol className="why-when">
        {WHEN.map((label, i) => (
          <li key={label} data-now={i === when}>
            {label}
          </li>
        ))}
      </ol>
    </figure>
  );
}
