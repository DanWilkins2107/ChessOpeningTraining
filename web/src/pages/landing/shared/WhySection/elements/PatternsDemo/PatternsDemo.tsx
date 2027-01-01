import { Board } from '../../../../../../elements/Board/Board';
import { Side } from '../../../../../../shared/Side/Side';
import type { Pattern } from '../../../pattern/pattern';
import { AttackMarks } from './elements/AttackMarks/AttackMarks';
import { usePatternsDemo } from './elements/usePatternsDemo/usePatternsDemo';
import './PatternsDemo.css';

export function PatternsDemo({ patterns }: { patterns: Pattern[] }) {
  const { pattern, position, attackToMark } = usePatternsDemo(patterns);

  return (
    // Decorative, so screen readers and the tab key skip it.
    <figure className="patterns-demo" inert>
      <Board
        // A new board per pattern, so pieces don't slide between positions.
        key={pattern.name}
        position={position}
        orientation={Side.White}
        animatePieces
        showMoveHints={false}
      >
        {attackToMark && (
          <AttackMarks
            from={attackToMark.movedTo}
            targets={attackToMark.attackedSquares}
          />
        )}
      </Board>
      <figcaption>
        <p className="patterns-demo-name">{pattern.name}</p>
        <p>{pattern.text}</p>
      </figcaption>
    </figure>
  );
}
