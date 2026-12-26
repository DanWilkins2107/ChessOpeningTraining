import { useState } from 'react';
import { Button } from '../../../shared/Button/Button';
import { LEVELS } from './trees';

type WelcomeProps = {
  /** Already asked on the landing page, so not asked again. */
  known: boolean;
  level?: string;
  onNext: (level: string) => void;
};

export function Welcome({ known, level, onNext }: WelcomeProps) {
  const [chosen, setChosen] = useState(level);
  return (
    <section className="gs-narrow">
      <h1>Welcome! Let&rsquo;s create your first move tree</h1>
      <p className="gs-lead">
        A move tree holds the moves you want to remember, and your answer to
        each reply. We&rsquo;ll build one together, then train it.
      </p>
      {!known && (
        <fieldset>
          <legend>What&rsquo;s your chess.com rating?</legend>
          <p className="gs-muted">
            So we can suggest a good place to start. A rough guess is fine.
          </p>
          <div className="gs-levels-grid">
            {LEVELS.map(({ id, name, detail }) => (
              <label key={id} className="gs-level">
                <input
                  type="radio"
                  name="level"
                  checked={chosen === id}
                  onChange={() => setChosen(id)}
                />
                <span>
                  <strong>{name}</strong>
                  <span className="gs-muted">{detail}</span>
                </span>
              </label>
            ))}
          </div>
        </fieldset>
      )}
      <div className="gs-next">
        <Button disabled={!chosen} onClick={() => onNext(chosen!)}>
          {known ? "Let's go" : 'Next'}
        </Button>
      </div>
    </section>
  );
}
