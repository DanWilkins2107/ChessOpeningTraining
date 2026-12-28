import { useEffect, useRef } from 'react';
import type { StepId } from '../../shared/steps/steps.constants';

export function useFocusOnStepChange(step: StepId) {
  const target = useRef<HTMLElement>(null);
  const shownStep = useRef(step);

  // Changing step takes the pressed button away, dropping its focus to the body.
  useEffect(() => {
    if (shownStep.current === step) return;
    shownStep.current = step;
    target.current!.focus();
  }, [step]);

  return target;
}
