// fallow-ignore-file unused-file -- cbef563b 2027-01-29 landed ahead of the training session (aaf71c83), its first consumer.
import type { Exercise } from '../../shared/Exercise/Exercise';
import type { MoveNode } from '../../shared/MoveNode/MoveNode';
import { nextPool } from './elements/nextPool/nextPool';
import { recencyWeight } from './shared/recencyWeight/recencyWeight';
import type { Side } from '../../shared/Side/Side';
import type { TrainingSession } from './shared/TrainingSession/TrainingSession';
import { weighExercises } from './elements/weighExercises/weighExercises';

type Trees = Record<Side, MoveNode[]>;
type Candidate = ReturnType<typeof weighExercises>[number];
type Pick = { exercise: Exercise; session: TrainingSession };

export const pickExercise = (
  trees: Trees,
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

const weighFinished = ({ exercises, history }: TrainingSession): Candidate[] =>
  exercises
    .filter((exercise) => exercise.status === 'finished')
    .map(({ type, side, path }) => ({ type, side, path }))
    .map((exercise) => ({
      exercise,
      weight: recencyWeight(exercise, history),
    }));

const drawWeighted = (
  candidates: Candidate[],
  roll: number,
): Exercise | undefined => {
  const total = candidates.reduce((sum, { weight }) => sum + weight, 0);
  let left = roll * total;
  for (const { exercise, weight } of candidates) {
    left -= weight;
    if (left < 0) return exercise;
  }
  return candidates.at(-1)?.exercise;
};
