import type { Exercise } from '../../shared/Exercise/Exercise';
import type { CombinedMoveTrees } from '../../shared/CombinedMoveTrees/CombinedMoveTrees';
import { drawWeighted } from './elements/drawWeighted/drawWeighted';
import { nextPool } from './elements/nextPool/nextPool';
import type { TrainingSession } from './shared/TrainingSession/TrainingSession';
import { weighExercises } from './elements/weighExercises/weighExercises';
import { weighFinished } from './elements/weighFinished/weighFinished';

type Pick = { exercise: Exercise; session: TrainingSession };

export const pickExercise = (
  trees: CombinedMoveTrees[],
  session: TrainingSession,
  random: () => number = Math.random,
): Pick | undefined => {
  const pool = nextPool(trees, session, random);
  const candidates =
    pool.length > 0
      ? weighExercises(trees, session, pool)
      : weighFinished(session);
  const exercise = drawWeighted(candidates, random());
  if (exercise === undefined) return undefined;
  return {
    exercise,
    session: { ...session, pool, history: [...session.history, exercise] },
  };
};
