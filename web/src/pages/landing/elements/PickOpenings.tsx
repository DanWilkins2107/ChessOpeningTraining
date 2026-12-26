import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../../../shared/Button/Button';
import { Side } from '../../../shared/Side/Side';
import { SIGN_IN_ROUTE_PATH } from '../../(auth)/sign-in/router.constants';
import { MiniBoard } from '../shared/MiniBoard';
import { AGAINST_D4, AGAINST_E4, AS_WHITE, numbered } from '../shared/openings';
import type { Opening } from '../shared/openings';
import { SaveForm } from '../shared/SaveForm';

const STEPS = [
  {
    ask: 'What do you play as White?',
    label: 'As White',
    side: Side.White,
    options: AS_WHITE,
  },
  {
    ask: 'What do you play against 1.e4?',
    label: 'Against 1.e4',
    side: Side.Black,
    options: AGAINST_E4,
  },
  {
    ask: 'What do you play against 1.d4?',
    label: 'Against 1.d4',
    side: Side.Black,
    options: AGAINST_D4,
  },
];

export function PickOpenings() {
  const [step, setStep] = useState(0);
  // null is a skipped question.
  const [picks, setPicks] = useState<(Opening | null)[]>([]);

  const answer = (pick: Opening | null) => {
    const next = [...picks];
    next[step] = pick;
    setPicks(next);
    // Changing one answer goes straight back to the result.
    setStep(next.length === STEPS.length ? STEPS.length : step + 1);
    window.scrollTo(0, 0);
  };

  if (step === STEPS.length) {
    const count = picks.filter(Boolean).length;
    const trees = count === 1 ? '1 opening' : `${count} openings`;
    return (
      <div className="pick-result">
        <section>
          <h1 className="landing-title-small">Your repertoire</h1>
          <ul className="pick-result-list">
            {STEPS.map(({ label, side }, i) => {
              const pick = picks[i];
              return (
                <li key={label} className="pick-result-row">
                  <MiniBoard moves={pick?.moves ?? []} side={side} />
                  <div>
                    <span className="landing-muted">{label}</span>
                    <b>{pick?.name ?? 'Not chosen yet'}</b>
                    {pick && <span>{numbered(pick.moves)}</span>}
                  </div>
                  <button
                    type="button"
                    className="landing-text-button"
                    aria-label={`Change ${label}`}
                    onClick={() => setStep(i)}
                  >
                    {pick ? 'Change' : 'Choose'}
                  </button>
                </li>
              );
            })}
          </ul>
        </section>
        <section className="landing-card">
          <SaveForm
            heading="Sign up to start training"
            lead={
              count
                ? `We’ll set up ${trees} for you, with the main lines ready to train.`
                : 'You can add openings whenever you like.'
            }
            action="Sign up"
            kept={
              count ? `Your ${trees} will be in your repertoire.` : undefined
            }
          />
        </section>
      </div>
    );
  }

  const { ask, side, options } = STEPS[step];
  return (
    <div className="pick">
      <div
        className="pick-progress"
        role="progressbar"
        aria-label="Questions"
        aria-valuemin={0}
        aria-valuemax={STEPS.length}
        aria-valuenow={step}
      >
        {STEPS.map(({ label }, i) => (
          <span key={label} data-done={i <= step} />
        ))}
      </div>
      <div>
        <h1 className="landing-title-small">{ask}</h1>
        {step === 0 && (
          <p className="pick-intro">
            Answer three questions and we’ll set up a repertoire for you to
            train. Have an account? <Link to={SIGN_IN_ROUTE_PATH}>Sign in</Link>
          </p>
        )}
      </div>
      <div className="pick-options" data-count={options.length}>
        {options.map((option) => (
          <button
            key={option.name}
            type="button"
            className="pick-option"
            aria-pressed={picks[step]?.name === option.name}
            onClick={() => answer(option)}
          >
            <MiniBoard moves={option.moves} side={side} />
            <span className="pick-option-text">
              <b>{option.name}</b>
              <span>{numbered(option.moves)}</span>
              <span className="landing-muted">{option.about}</span>
            </span>
          </button>
        ))}
      </div>
      <div className="pick-actions">
        {step > 0 && (
          <Button
            disabled={false}
            variant="secondary"
            onClick={() => setStep(step - 1)}
          >
            Back
          </Button>
        )}
        <button
          type="button"
          className="landing-text-button"
          onClick={() => answer(null)}
        >
          I don’t know yet
        </button>
      </div>
    </div>
  );
}
