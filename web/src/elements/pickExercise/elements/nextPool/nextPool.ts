// fallow-ignore-file unused-file -- cbef563b 2027-01-29 landed ahead of the training session (aaf71c83), its first consumer.
import type { Exercise } from '../../../../shared/Exercise/Exercise';
import { levelWeight } from '../../shared/levelWeight/levelWeight';
import type { CombinedMoveTrees } from '../../../../shared/CombinedMoveTrees/CombinedMoveTrees';
import { sameExercise } from '../../shared/sameExercise/sameExercise';
import type { TrainingSession } from '../../shared/TrainingSession/TrainingSession';

type Tracked = TrainingSession['exercises'][number];

const ENOUGH_WORK = 15;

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

const staysIn = (exercise: Tracked, pool: Exercise[]) =>
  exercise.status === 'active' ||
  (exercise.status === 'unseen' && inPool(exercise, pool));

const isUntouchedLine = (exercise: Tracked, pool: Exercise[]) =>
  exercise.type === 'line' &&
  exercise.status === 'unseen' &&
  !inPool(exercise, pool);

const inPool = (exercise: Exercise, pool: Exercise[]) =>
  pool.some((member) => sameExercise(exercise, member));

const drawUntilEnoughWork = (
  untouchedLines: Tracked[],
  workStillNeeded: number,
  workFor: (exercise: Exercise) => number,
  random: () => number,
): Tracked[] => {
  const left = [...untouchedLines];
  const drawn: Tracked[] = [];
  let workDrawn = 0;
  while (workDrawn < workStillNeeded && left.length > 0) {
    const [next] = left.splice(Math.floor(random() * left.length), 1);
    drawn.push(next);
    workDrawn += workFor(next);
  }
  return drawn;
};

const withoutStatus = ({ type, side, startFen, path }: Tracked): Exercise => ({
  type,
  side,
  startFen,
  path,
});
