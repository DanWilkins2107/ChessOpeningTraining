// fallow-ignore-file unused-file -- cbef563b 2027-01-29 landed ahead of the training session (aaf71c83), its first consumer.
import type { Exercise } from '../Exercise/Exercise';

export const confidenceWeight = ({ type }: Exercise, percent: number): number =>
  1 + ((type === 'line' ? 100 - percent : percent) / 100) * 0.2;
