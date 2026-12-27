import { Button } from '../../../../shared/Button/Button';
import { PIECES } from '../../../../shared/pieces/pieces.constants';
import type { RatingLevel } from '../../shared/readyMadeMoveTrees/readyMadeMoveTrees.constants';
import { TreeSketch } from './elements/TreeSketch/TreeSketch';
import './Welcome.css';

type WelcomeProps = {
  /** The landing page already asked, so don't ask again. */
  alreadyAsked: boolean;
  level: RatingLevel | undefined;
  onNext: (level: RatingLevel) => void;
};

const CHOICES: { level: RatingLevel; label: string; piece: string }[] = [
  { level: 'new_to_chess', label: 'New to Chess', piece: 'P' },
  { level: 'under_800', label: 'Under 800', piece: 'N' },
  { level: '800_to_1500', label: '800–1500', piece: 'R' },
  { level: 'over_1500', label: '1500+', piece: 'Q' },
];

export function Welcome({ alreadyAsked, level, onNext }: WelcomeProps) {
  return (
    <div className="welcome">
      <h1>Let&rsquo;s create your first move tree</h1>
      <TreeSketch />
      {alreadyAsked && level ? (
        <Button disabled={false} onClick={() => onNext(level)}>
          Let&rsquo;s go
        </Button>
      ) : (
        <div className="welcome-rating">
          <h2 id="welcome-rating">What&rsquo;s your rating?</h2>
          <p className="welcome-note">A rough guess is fine</p>
          <div
            className="welcome-choices"
            role="group"
            aria-labelledby="welcome-rating"
          >
            {CHOICES.map((choice) => (
              <button
                key={choice.level}
                type="button"
                className="welcome-choice"
                aria-pressed={choice.level === level}
                onClick={() => onNext(choice.level)}
              >
                <img src={PIECES[choice.piece].image} alt="" />
                {choice.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
