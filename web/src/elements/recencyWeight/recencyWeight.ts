// fallow-ignore-file unused-file -- cbef563b 2027-01-29 landed ahead of the training session (aaf71c83), its first consumer.
import type { Exercise } from '../Exercise/Exercise';

export const recencyWeight = (exercise: Exercise, recent: Exercise[]): number =>
  holdBack(exercise, recent.at(-1), 0.01, 0.6) *
  holdBack(exercise, recent.at(-2), 0.1, 0.8);

const holdBack = (
  exercise: Exercise,
  pick: Exercise | undefined,
  sameWeight: number,
  sameTypeWeight: number,
): number =>
  (isSame(exercise, pick) ? sameWeight : 1) *
  (exercise.type === pick?.type ? sameTypeWeight : 1);

const isSame = (a: Exercise, b: Exercise | undefined) =>
  b !== undefined && key(a) === key(b);

const key = ({ type, side, path }: Exercise) =>
  JSON.stringify([type, side, path]);
