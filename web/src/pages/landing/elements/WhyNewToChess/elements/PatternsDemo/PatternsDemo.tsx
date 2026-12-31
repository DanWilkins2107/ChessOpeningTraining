import { Board } from '../../../../../../elements/Board/Board';
import { Side } from '../../../../../../shared/Side/Side';
import { AttackMarks } from './elements/AttackMarks/AttackMarks';
import { PATTERNS } from './elements/patterns/patterns.constants';
import { usePatternSteps } from './elements/usePatternSteps/usePatternSteps';
import './PatternsDemo.css';

export function PatternsDemo() {
  const { index, played } = usePatternSteps(PATTERNS.length);
  const { name, text, before, after, movedTo, attackedSquares } =
    PATTERNS[index];

  return (
    // Decorative, so screen readers and the tab key skip it.
    <figure className="patterns-demo" inert>
      <Board
        // A new board per pattern, so pieces don't slide between positions.
        key={name}
        position={played ? after : before}
        orientation={Side.White}
        animatePieces
        showMoveHints={false}
      >
        {played && <AttackMarks from={movedTo} targets={attackedSquares} />}
      </Board>
      <figcaption>
        <p className="patterns-demo-name">{name}</p>
        <p>{text}</p>
      </figcaption>
    </figure>
  );
}
