import { useEffect, useRef } from 'react';
import type { StepId } from '../../shared/steps/steps.constants';

export function useFocusOnStepChange(step: StepId) {
  const target = useRef<HTMLElement>(null);
  const shownStep = useRef(step);

  useEffect(() => {
    if (shownStep.current === step) return;
    shownStep.current = step;
    target.current!.focus();
  }, [step]);

  return target;
}
