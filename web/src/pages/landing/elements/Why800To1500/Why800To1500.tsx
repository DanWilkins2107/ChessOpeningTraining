import { PatternsDemo } from '../WhyNewToChess/elements/PatternsDemo/PatternsDemo';
import { PATTERNS_800_TO_1500 } from '../WhyNewToChess/elements/PatternsDemo/elements/patterns/patterns.constants';
import '../WhyNewToChess/WhyNewToChess.css';

export function Why800To1500() {
  return (
    <div className="why-new-to-chess">
      <div className="why-new-to-chess-text">
        <h2>Why use ChessTrees?</h2>
        <p>
          You know how to play, but the same traps and missed chances keep
          deciding your games. Playing more doesn&rsquo;t always fix that.
        </p>
        <p>
          Using ChessTrees, you&rsquo;ll be able to learn what to play in your
          openings, and practise it until you remember it in a real game.
        </p>
      </div>
      <PatternsDemo patterns={PATTERNS_800_TO_1500} />
    </div>
  );
}
