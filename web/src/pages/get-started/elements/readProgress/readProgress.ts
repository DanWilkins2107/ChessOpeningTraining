import { pickedMoveTree } from '../../../../shared/pickedMoveTree/pickedMoveTree';
import { levelIn } from './elements/levelIn/levelIn';
import { stepIn } from './elements/stepIn/stepIn';

/** The step the URL asks for, or the first one still missing its answer. */
export function readProgress(params: URLSearchParams) {
  const step = stepIn(params);
  const level = levelIn(params);
  const tree = pickedMoveTree(params);

  if (step === 'welcome' || !level) return { step: 'welcome', level } as const;
  if (step === 'pick' || !tree) return { step: 'pick', level } as const;
  return { step, tree };
}
