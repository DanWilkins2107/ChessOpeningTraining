import type { Exercise } from '../../../web/src/shared/Exercise/Exercise.ts';

const LINES_PER_TEST = 10;

export function pickTestExercises(
  exercises: Exercise[],
  random: () => number = Math.random,
): Exercise[] {
  if (exercises.length === 0) return [];
  const shuffled = weightedShuffle(exercises, random);
  return Array.from(
    { length: LINES_PER_TEST },
    (_, index) => shuffled[index % shuffled.length],
  );
}

// Gives the same odds as drawing one at a time by weight, without putting any back (Efraimidis and Spirakis).
const weightedShuffle = (exercises: Exercise[], random: () => number) =>
  exercises
    .map((exercise) => ({
      exercise,
      key: random() ** (1 / weightOf(exercise)),
    }))
    .sort((a, b) => b.key - a.key)
    .map(({ exercise }) => exercise);

const weightOf = ({ type }: Exercise) => (type === 'line' ? 2 : 1);
