import type { Exercise } from '../../../web/src/shared/Exercise/Exercise.ts';
import { weightOf } from './weightOf.ts';

// Gives the same odds as drawing one at a time by weight, without putting any back (Efraimidis and Spirakis).
export const weightedShuffle = (exercises: Exercise[], random: () => number) =>
  exercises
    .map((exercise) => ({
      exercise,
      key: random() ** (1 / weightOf(exercise)),
    }))
    .sort((a, b) => b.key - a.key)
    .map(({ exercise }) => exercise);
