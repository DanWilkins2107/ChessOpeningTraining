import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Build } from './elements/Build';
import { Done } from './elements/Done';
import { Pick } from './elements/Pick';
import { Steps } from './elements/Steps';
import type { StepId } from './elements/Steps';
import { Train } from './elements/Train';
import type { Score } from './elements/Train';
import { LEVELS, TREES } from './elements/trees';
import { Welcome } from './elements/Welcome';
import './get-started.css';

const BACK: Partial<Record<string, StepId>> = {
  pick: 'welcome',
  build: 'pick',
  train: 'build',
  done: 'train',
};

// The step, level and tree live in the URL, so the browser's own back button
// and a refresh both work. The landing page passes its level as `rating`.
export function GetStarted() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const [score, setScore] = useState<Score>();
  const rating = params.get('rating');
  const known = LEVELS.some(({ id }) => id === rating);
  const level = LEVELS.find(
    ({ id }) => id === (params.get('level') ?? rating),
  )?.id;
  const tree = TREES.find(({ id }) => id === params.get('tree'));

  const currentStep = (): StepId => {
    const wanted = params.get('step') ?? '';
    if (!level || !(wanted in BACK)) return 'welcome';
    return tree ? (wanted as StepId) : 'pick';
  };
  const step = currentStep();

  const go = (to: StepId, extra: Record<string, string> = {}) => {
    const next = new URLSearchParams(params);
    for (const [key, value] of Object.entries({ ...extra, step: to }))
      next.set(key, value);
    navigate({ search: next.toString() });
    window.scrollTo(0, 0);
  };
  const back = BACK[step];

  return (
    <div className="gs">
      <Steps current={step} onBack={back && (() => go(back))} />
      {step === 'welcome' && (
        <Welcome
          known={known}
          level={level}
          onNext={(chosen) => go('pick', { level: chosen })}
        />
      )}
      {step === 'pick' && (
        <Pick
          level={level!}
          picked={tree?.id}
          onNext={(chosen) => go('build', { tree: chosen })}
        />
      )}
      {step === 'build' && <Build tree={tree!} onNext={() => go('train')} />}
      {step === 'train' && (
        <Train
          tree={tree!}
          onNext={(result) => {
            setScore(result);
            go('done');
          }}
        />
      )}
      {step === 'done' && <Done tree={tree!} score={score} />}
    </div>
  );
}
