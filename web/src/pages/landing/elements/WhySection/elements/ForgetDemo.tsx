import { Side } from '../../../../../shared/Side/Side';
import { LineBoard } from './LineBoard';
import { useSteps } from './useSteps';

const LINE = 'e4 c6 d4 d5 e5 Bf5 Nf3 e6 Be2 c5'.split(' ');
const STUCK = LINE.length - 1;
const HOLDS = [
  700,
  ...LINE.map((_, i) => (i + 1 === STUCK ? 3800 : i === STUCK ? 4500 : 750)),
];

const noteAt = (ply: number) => {
  if (ply < STUCK) return 'Caro-Kann, Advance. So far so good.';
  if (ply === STUCK) return 'Your move. You knew this one last week.';
  return 'It was c5. Miss it in training and we ask it more often.';
};

export function ForgetDemo() {
  const ply = useSteps(HOLDS, STUCK);
  return (
    <figure className="why-demo">
      <LineBoard line={LINE.slice(0, ply).join(' ')} side={Side.Black} />
      <figcaption>
        <p className="why-line">
          {LINE.map((san, i) => (
            <span key={i} data-played={i < ply} data-gap={i === STUCK}>
              {i % 2 === 0 && <small>{i / 2 + 1}.</small>}
              {i === STUCK && ply <= STUCK ? '?' : san}
            </span>
          ))}
        </p>
        <p className="why-note">{noteAt(ply)}</p>
      </figcaption>
    </figure>
  );
}
