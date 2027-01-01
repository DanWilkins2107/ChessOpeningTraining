import { RATING_LEVELS } from '../../../../shared/readyMadeMoveTrees/readyMadeMoveTrees.constants';
import { pickedMoveTree } from '../../../../shared/pickedMoveTree/pickedMoveTree';
import { STEPS } from '../../shared/steps/steps.constants';

/** The step the URL asks for, or the first one still missing its answer. */
export function readProgress(params: URLSearchParams) {
  const step = stepIn(params);
  const level = levelIn(params);
  const tree = pickedMoveTree(params);

  if (step === 'welcome' || !level) return { step: 'welcome', level } as const;
  if (step === 'pick' || !tree) return { step: 'pick', level } as const;
  return { step, level, tree };
}

const stepIn = (params: URLSearchParams) =>
  STEPS.find(({ id }) => id === params.get('step'))?.id ?? 'welcome';

// The landing page passes the level it asked for as `rating`.
const levelIn = (params: URLSearchParams) =>
  [params.get('level'), params.get('rating')]
    .map((asked) => RATING_LEVELS.find((known) => known === asked))
    .find((known) => known !== undefined);
