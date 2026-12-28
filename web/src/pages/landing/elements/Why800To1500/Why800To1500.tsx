import { PatternsDemo } from '../WhyNewToChess/elements/PatternsDemo/PatternsDemo';
import { PATTERNS_800_TO_1500 } from '../WhyNewToChess/elements/PatternsDemo/elements/patterns/patterns.constants';
import '../WhyNewToChess/WhyNewToChess.css';

export function Why800To1500() {
  return (
    <div className="why-new-to-chess">
      <div className="why-new-to-chess-text">
        <h2>Why use ChessTrees?</h2>
        <p>
          To reach the next level, you need to know your openings more deeply,
          and the patterns that stop you throwing away good positions in the
          middlegame and endgame.
        </p>
        <p>
          ChessTrees helps you learn both. Build them into move trees, and
          spaced repetition brings each move back for practice just before you
          forget it.
        </p>
      </div>
      <PatternsDemo patterns={PATTERNS_800_TO_1500} />
    </div>
  );
}
