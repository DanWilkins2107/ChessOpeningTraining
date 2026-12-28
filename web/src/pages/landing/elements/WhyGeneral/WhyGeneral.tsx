import { WhySection } from '../WhySection/WhySection';
import { GENERAL_PATTERNS } from '../WhySection/elements/PatternsDemo/elements/patterns/patterns.constants';

export function WhyGeneral() {
  return (
    <WhySection patterns={GENERAL_PATTERNS}>
      <p>
        There&rsquo;s plenty of good chess advice out there. The hard part is
        remembering it in the middle of a game.
      </p>
      <p>
        Using ChessTrees, you&rsquo;ll practise openings, tactics and checkmates
        until you know them, and spend more time on the ones you miss.
      </p>
    </WhySection>
  );
}
