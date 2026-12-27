import { useMemo } from 'react';
import { Board } from '../../../../../elements/Board/Board';
import { linePosition } from '../../../../../shared/linePosition/linePosition';
import { Side } from '../../../../../shared/Side/Side';
import { useSteps } from './useSteps';

const PATTERNS = [
  {
    name: 'The fork',
    text: 'One piece attacks two at once.',
    fen: 'r3k2r/pp3ppp/8/3N4/8/8/PPP2PPP/4K3 w - - 0 1',
    move: 'Nc7+',
    from: 'c7',
    targets: ['a8', 'e8'],
  },
  {
    name: 'The pin',
    text: 'The knight can’t move without exposing its king.',
    fen: 'r3k3/ppp2ppp/2n5/8/8/8/PPP2PPP/4KB2 w - - 0 1',
    move: 'Bb5',
    from: 'b5',
    targets: ['e8'],
  },
  {
    name: 'The back-rank mate',
    text: 'The king is trapped behind its own pawns.',
    fen: '6k1/5ppp/8/8/8/8/5PPP/3R2K1 w - - 0 1',
    move: 'Rd8#',
    from: 'd8',
    targets: ['g8'],
  },
];
const HOLDS = PATTERNS.flatMap(() => [1100, 3400]);

const centre = (square: string) => ({
  x: square.charCodeAt(0) - 97 + 0.5,
  y: 8 - Number(square[1]) + 0.5,
});

export function PatternsDemo() {
  const step = useSteps(HOLDS, 1);
  const played = step % 2 === 1;
  const { name, text, fen, move, from, targets } =
    PATTERNS[Math.floor(step / 2)];
  const position = useMemo(
    () => linePosition(played ? [move] : [], fen),
    [played, move, fen],
  );
  const start = centre(from);
  return (
    <figure className="why-demo why-patterns">
      <Board
        key={name}
        position={position}
        orientation={Side.White}
        animatePieces
        showMoveHints={false}
      >
        {played && (
          <svg className="why-attack" viewBox="0 0 8 8" aria-hidden="true">
            {targets.map((target) => {
              const end = centre(target);
              return (
                <g key={target}>
                  <rect x={end.x - 0.5} y={end.y - 0.5} width="1" height="1" />
                  <line x1={start.x} y1={start.y} x2={end.x} y2={end.y} />
                </g>
              );
            })}
          </svg>
        )}
      </Board>
      <figcaption>
        <p className="why-note">{name}</p>
        <p>{text}</p>
      </figcaption>
    </figure>
  );
}
