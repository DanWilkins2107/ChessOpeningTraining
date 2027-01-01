import { WhySection } from '../../shared/WhySection/WhySection';
import { INTERMEDIATE_PATTERNS } from './elements/patterns/patterns.constants';

export function Why800To1500() {
  return (
    <WhySection patterns={INTERMEDIATE_PATTERNS}>
      <p>
        To reach the next level, you need to know your openings more deeply, as
        well as the patterns that stop you throwing away good positions in the
        middlegame and endgame.
      </p>
      <p>
        ChessTrees helps you learn both. You&rsquo;ll practise full opening
        lines, as well as the checkmates and endgames that finish them.
      </p>
    </WhySection>
  );
}
