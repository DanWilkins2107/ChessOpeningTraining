import { WhySection } from '../../shared/WhySection/WhySection';
import { PATTERNS_1500_PLUS } from './elements/patterns/patterns.constants';

export function Why1500Plus() {
  return (
    <WhySection patterns={PATTERNS_1500_PLUS}>
      <p>
        When your openings become more complex, it&rsquo;s hard to remember
        which move answers which reply. ChessTrees helps with this by allowing
        you to train both your moves and your opponent&rsquo;s, so you can keep
        track of when your opponent deviates from what you expect.
      </p>
      <p>
        You&rsquo;ll also be able to practise the patterns that will allow you
        to convert middlegames and endgames against strong players with ease,
        from the sacrifice that punishes a mistake to the pawn break that leaves
        a lasting weakness.
      </p>
    </WhySection>
  );
}
