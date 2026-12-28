import type { Exercise } from '../../../web/src/shared/Exercise/Exercise.ts';
import type { ExerciseStatus } from '../../../web/src/shared/ExerciseStatus/ExerciseStatus.ts';

type Tracked = Exercise & { status: ExerciseStatus };

const LINES_PER_TEST = 10;

export function pickTestExercises(
  exercises: Tracked[],
  random: () => number = Math.random,
): Exercise[] {
  const started = exercises.filter(({ status }) => status !== 'unseen');
  const untrained = exercises.filter(({ status }) => status === 'unseen');
  const startedThenUntrained = [
    ...weightedShuffle(started, random),
    ...weightedShuffle(untrained, random),
  ];
  if (startedThenUntrained.length === 0) return [];
  return Array.from(
    { length: LINES_PER_TEST },
    (_, index) => startedThenUntrained[index % startedThenUntrained.length],
  );
}

// Gives the same odds as drawing one at a time by weight, without putting any back (Efraimidis and Spirakis).
const weightedShuffle = (exercises: Tracked[], random: () => number) =>
  exercises
    .map((exercise) => ({
      exercise,
      key: random() ** (1 / weightOf(exercise)),
    }))
    .sort((a, b) => b.key - a.key)
    .map(({ exercise }) => exercise);

const weightOf = ({ type }: Exercise) => (type === 'line' ? 2 : 1);
