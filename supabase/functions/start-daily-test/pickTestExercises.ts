import type { Exercise } from '../../../web/src/shared/Exercise/Exercise.ts';
import { LINES_PER_TEST } from './pickTestExercises.constants.ts';
import { weightedShuffle } from './weightedShuffle.ts';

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
