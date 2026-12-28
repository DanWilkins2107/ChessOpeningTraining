import { PatternsDemo } from '../WhyNewToChess/elements/PatternsDemo/PatternsDemo';
import { UNDER_800_PATTERNS } from '../WhyNewToChess/elements/PatternsDemo/elements/patterns/patterns.constants';
import '../WhyNewToChess/WhyNewToChess.css';

export function WhyUnder800() {
  return (
    <div className="why-new-to-chess">
      <div className="why-new-to-chess-text">
        <h2>Why use ChessTrees?</h2>
        <p>
          ChessTrees will help you learn the patterns you need to know to reach
          higher rating levels.
        </p>
        <p>
          That&rsquo;s not just openings. You&rsquo;ll also learn the tactics
          that win pieces and the checkmates that finish games.
        </p>
      </div>
      <PatternsDemo patterns={UNDER_800_PATTERNS} />
    </div>
  );
}
