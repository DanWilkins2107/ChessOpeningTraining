import { STEPS } from '../../shared/steps/steps.constants';
import type { StepId } from '../../shared/steps/steps.constants';
import { BackLink } from './elements/BackLink/BackLink';
import './StepProgress.css';

export function StepProgress({ current }: { current: StepId }) {
  const currentIndex = STEPS.findIndex(({ id }) => id === current);
  return (
    <div className="step-progress">
      {currentIndex > 0 && <BackLink to={STEPS[currentIndex - 1].id} />}
      <ol className="step-progress-list" aria-label="Your progress">
        {STEPS.map(({ id, name }, index) => (
          <li
            key={id}
            className="step-progress-step"
            data-reached={index <= currentIndex}
            aria-current={index === currentIndex ? 'step' : undefined}
          >
            <span className="step-progress-name">{name}</span>
          </li>
        ))}
      </ol>
      <span className="step-progress-count">
        {currentIndex + 1} of {STEPS.length}
      </span>
    </div>
  );
}
