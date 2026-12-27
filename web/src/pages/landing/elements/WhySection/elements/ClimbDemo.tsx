import { PIECES } from '../../../../../shared/pieces/pieces.constants';

const STEPS = ['P', 'N', 'B', 'R', 'Q'];

export function ClimbDemo() {
  return (
    <figure className="why-demo why-climb" aria-hidden="true">
      {STEPS.map((piece, i) => (
        <div key={piece} style={{ animationDelay: `${i * 220}ms` }}>
          <img src={PIECES[piece].image} alt="" />
          <span style={{ height: `${2 + i * 3.5}rem` }} />
        </div>
      ))}
    </figure>
  );
}
