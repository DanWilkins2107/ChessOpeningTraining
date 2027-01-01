import { WhySection } from '../../shared/WhySection/WhySection';
import { PATTERNS_800_TO_1500 } from './elements/patterns/patterns.constants';

export function Why800To1500() {
  return (
    <WhySection patterns={PATTERNS_800_TO_1500}>
      <p>
        To reach the next level, you need to know your openings more deeply, as
        well as the patterns that stop you throwing away good positions in the
        middlegame and endgame.
      </p>
      <p>
        ChessTrees helps you learn both. You&rsquo;ll practise full opening
        lines, as well as the checkmates and endgames that finish games.
      </p>
    </WhySection>
  );
}
