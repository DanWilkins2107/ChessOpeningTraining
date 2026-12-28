import { PatternsDemo } from '../WhyNewToChess/elements/PatternsDemo/PatternsDemo';
import { UNDER_800_PATTERNS } from '../WhyNewToChess/elements/PatternsDemo/elements/patterns/patterns.constants';
import '../WhyNewToChess/WhyNewToChess.css';

export function WhyUnder800() {
  return (
    <div className="why-new-to-chess">
      <div className="why-new-to-chess-text">
        <h2>Why use ChessTrees?</h2>
        <p>
          You know how to play, but it&rsquo;s easy to lose a piece in the first
          few moves and spend the rest of the game catching up.
        </p>
        <p>
          Using ChessTrees, you&rsquo;ll learn good opening moves and practise
          them until you remember them, so you start each game with a plan.
        </p>
      </div>
      <PatternsDemo patterns={UNDER_800_PATTERNS} />
    </div>
  );
}
