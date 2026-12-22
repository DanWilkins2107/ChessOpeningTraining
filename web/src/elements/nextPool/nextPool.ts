// fallow-ignore-file unused-file -- cbef563b 2027-01-29 landed ahead of the training session (aaf71c83), its first consumer.
import { deriveExercises } from '../deriveExercises/deriveExercises';
import type { Exercise } from '../Exercise/Exercise';
import type { ExerciseStatus } from '../ExerciseStatus/ExerciseStatus';
import { levelWeight } from '../levelWeight/levelWeight';
import type { MoveNode } from '../../shared/MoveNode/MoveNode';
import { sameExercise } from '../sameExercise/sameExercise';
import type { Side } from '../../shared/Side/Side';
import type { TrainingSession } from '../TrainingSession/TrainingSession';

type Trees = Record<Side, MoveNode[]>;
type Derived = Exercise & { status: ExerciseStatus };

const ENOUGH_WORK = 15;

export const nextPool = (
  trees: Trees,
  { pool }: TrainingSession,
  random: () => number = Math.random,
): Exercise[] => {
  const exercises = deriveExercises(trees);
  const next = exercises.filter((exercise) => staysIn(exercise, pool));
  const newLines = exercises.filter(
    (exercise) =>
      exercise.type === 'line' &&
      exercise.status === 'unseen' &&
      !staysIn(exercise, pool),
  );
  const work = (exercise: Exercise) => levelWeight(trees, exercise);
  let total = next.reduce((sum, exercise) => sum + work(exercise), 0);
  while (total < ENOUGH_WORK && newLines.length > 0) {
    const [drawn] = newLines.splice(Math.floor(random() * newLines.length), 1);
    next.push(drawn);
    total += work(drawn);
  }
  return next.map(withoutStatus);
};

const staysIn = ({ status, ...exercise }: Derived, pool: Exercise[]) =>
  status === 'active' ||
  (status === 'unseen' &&
    pool.some((member) => sameExercise(exercise, member)));

const withoutStatus = ({ type, side, path }: Derived): Exercise => ({
  type,
  side,
  path,
});
