import { WhySection } from '../../shared/WhySection/WhySection';
import { UNDER_800_PATTERNS } from './elements/patterns/patterns.constants';

export function WhyUnder800() {
  return (
    <WhySection patterns={UNDER_800_PATTERNS}>
      <p>
        ChessTrees will help you learn the patterns you need to start climbing
        the rating ladder.
      </p>
      <p>
        You&rsquo;ll learn how to start the game off by training your openings,
        how to beat your opponents in the middlegame with tactics and patterns,
        and how to checkmate them in the endgame.
      </p>
    </WhySection>
  );
}
