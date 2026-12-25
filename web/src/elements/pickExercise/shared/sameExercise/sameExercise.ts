// fallow-ignore-file unused-file -- cbef563b 2027-01-29 landed ahead of the training session (aaf71c83), its first consumer.
import type { Exercise } from '../../../../shared/Exercise/Exercise';

export const sameExercise = (a: Exercise, b: Exercise | undefined): boolean =>
  b !== undefined && key(a) === key(b);

const key = ({ type, side, startFen, path }: Exercise) =>
  JSON.stringify([type, side, startFen, path]);
