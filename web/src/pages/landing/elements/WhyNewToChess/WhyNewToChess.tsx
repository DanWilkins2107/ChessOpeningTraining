import { PatternsDemo } from './elements/PatternsDemo/PatternsDemo';
import './WhyNewToChess.css';

export function WhyNewToChess() {
  return (
    <div className="why-new-to-chess">
      <div className="why-new-to-chess-text">
        <h2>Why use ChessTrees?</h2>
        <p>
          Chess has a lot to learn. Playing games is good practice, but
          sometimes you need more focused training.
        </p>
        <p>
          Using ChessTrees, you&rsquo;ll be able to learn the patterns that make
          chess easier to understand, and develop your skills over time.
        </p>
      </div>
      <PatternsDemo />
    </div>
  );
}
