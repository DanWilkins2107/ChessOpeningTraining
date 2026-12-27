import { STEPS } from '../../shared/steps/steps.constants';
import type { StepId } from '../../shared/steps/steps.constants';
import { BackLink } from './elements/BackLink/BackLink';
import './StepProgress.css';

export function StepProgress({ current }: { current: StepId }) {
  const at = STEPS.findIndex(({ id }) => id === current);
  return (
    <div className="step-progress">
      {at > 0 && <BackLink to={STEPS[at - 1].id} />}
      <ol className="step-progress-list" aria-label="Your progress">
        {STEPS.map(({ id, name }, index) => (
          <li
            key={id}
            className="step-progress-step"
            data-reached={index <= at}
            aria-current={index === at ? 'step' : undefined}
          >
            <span className="step-progress-name">{name}</span>
          </li>
        ))}
      </ol>
      <span className="step-progress-count">
        {at + 1} of {STEPS.length}
      </span>
    </div>
  );
}
