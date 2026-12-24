// fallow-ignore-file unused-file -- cbef563b 2027-01-29 landed ahead of the training session (aaf71c83), its first consumer.
import type { Exercise } from '../../../../shared/Exercise/Exercise';
import { levelWeight } from '../../shared/levelWeight/levelWeight';
import type { MoveNode } from '../../../../shared/MoveNode/MoveNode';
import { sameExercise } from '../../shared/sameExercise/sameExercise';
import type { Side } from '../../../../shared/Side/Side';
import type { TrainingSession } from '../../shared/TrainingSession/TrainingSession';

type Trees = Record<Side, MoveNode[]>;
type Tracked = TrainingSession['exercises'][number];

const ENOUGH_WORK = 15;

export const nextPool = (
  trees: Trees,
  { exercises, pool }: TrainingSession,
  random: () => number = Math.random,
): Exercise[] => {
  const work = (exercise: Exercise) => levelWeight(trees, exercise);
  const kept = exercises.filter((exercise) => staysIn(exercise, pool));
  const untouched = exercises.filter((exercise) =>
    isUntouchedLine(exercise, pool),
  );
  const room = ENOUGH_WORK - kept.reduce((sum, e) => sum + work(e), 0);
  return [...kept, ...draw(untouched, room, work, random)].map(withoutStatus);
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

const draw = (
  candidates: Tracked[],
  room: number,
  work: (exercise: Exercise) => number,
  random: () => number,
): Tracked[] => {
  const left = [...candidates];
  const drawn: Tracked[] = [];
  let total = 0;
  while (total < room && left.length > 0) {
    const [next] = left.splice(Math.floor(random() * left.length), 1);
    drawn.push(next);
    total += work(next);
  }
  return drawn;
};

const withoutStatus = ({ type, side, path }: Tracked): Exercise => ({
  type,
  side,
  path,
});
