import type { Exercise } from '../../../../shared/Exercise/Exercise';
import { levelWeight } from '../../shared/levelWeight/levelWeight';
import type { CombinedMoveTrees } from '../../../../shared/CombinedMoveTrees/CombinedMoveTrees';
import type { TrainingSession } from '../../shared/TrainingSession/TrainingSession';
import { drawUntilEnoughWork } from './elements/drawUntilEnoughWork/drawUntilEnoughWork';
import { isUntouchedLine } from './elements/isUntouchedLine/isUntouchedLine';
import { staysIn } from './elements/staysIn/staysIn';
import { withoutStatus } from './elements/withoutStatus/withoutStatus';
import { ENOUGH_WORK } from './nextPool.constants';

export const nextPool = (
  trees: CombinedMoveTrees[],
  { exercises, pool }: TrainingSession,
  random: () => number,
): Exercise[] => {
  const workFor = (exercise: Exercise) => levelWeight(trees, exercise);
  const kept = exercises.filter((exercise) => staysIn(exercise, pool));
  const untouchedLines = exercises.filter((exercise) =>
    isUntouchedLine(exercise, pool),
  );
  const workKept = kept.reduce((sum, exercise) => sum + workFor(exercise), 0);
  const workStillNeeded = ENOUGH_WORK - workKept;
  const drawn = drawUntilEnoughWork(
    untouchedLines,
    workStillNeeded,
    workFor,
    random,
  );
  return [...kept, ...drawn].map(withoutStatus);
};
