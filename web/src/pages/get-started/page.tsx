import { useSearchParams } from 'react-router-dom';
import { Build } from './elements/Build/Build';
import { Done } from './elements/Done/Done';
import { Pick } from './elements/Pick/Pick';
import { readProgress } from './elements/readProgress/readProgress';
import { StepProgress } from './elements/StepProgress/StepProgress';
import { Train } from './elements/Train/Train';
import { useFocusOnStepChange } from './elements/useFocusOnStepChange/useFocusOnStepChange';
import { Welcome } from './elements/Welcome/Welcome';
import { STEPS } from './shared/steps/steps.constants';
import type { StepId } from './shared/steps/steps.constants';
import './page.css';

// Progress lives in the URL, so a refresh and the browser's back button work.
export function GetStarted() {
  const [params, setParams] = useSearchParams();
  const progress = readProgress(params);
  const section = useFocusOnStepChange(progress.step);

  const goTo = (step: StepId, answer: { level?: string; tree?: string } = {}) =>
    setParams({ ...Object.fromEntries(params), ...answer, step });

  return (
    <div className="get-started">
      <StepProgress current={progress.step} />
      <section
        ref={section}
        aria-label={STEPS.find(({ id }) => id === progress.step)!.name}
        tabIndex={-1}
        className="get-started-step"
        data-step={progress.step}
      >
        {progress.step === 'welcome' && (
          <Welcome
            level={progress.level}
            onNext={(level) => goTo('pick', { level })}
          />
        )}
        {progress.step === 'pick' && (
          <Pick
            level={progress.level}
            onNext={(treeId) => goTo('build', { tree: treeId })}
          />
        )}
        {progress.step === 'build' && (
          <Build tree={progress.tree} onNext={() => goTo('train')} />
        )}
        {progress.step === 'train' && (
          <Train
            level={progress.level}
            tree={progress.tree}
            onNext={() => goTo('done')}
          />
        )}
        {progress.step === 'done' && <Done tree={progress.tree} />}
      </section>
    </div>
  );
}
