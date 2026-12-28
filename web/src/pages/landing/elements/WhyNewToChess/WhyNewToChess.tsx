import { WhySection } from '../WhySection/WhySection';
import { NEW_TO_CHESS_PATTERNS } from '../WhySection/elements/PatternsDemo/elements/patterns/patterns.constants';

export function WhyNewToChess() {
  return (
    <WhySection patterns={NEW_TO_CHESS_PATTERNS}>
      <p>
        Chess has a lot to learn. Playing games is good practice, but sometimes
        you need more focused training.
      </p>
      <p>
        Using ChessTrees, you&rsquo;ll be able to learn the patterns that make
        chess easier to understand, and develop your skills over time.
      </p>
    </WhySection>
  );
}
