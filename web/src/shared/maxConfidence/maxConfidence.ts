// fallow-ignore-file unused-file -- 3c64798f 2027-01-29 landed ahead of Exercises (c42b3cac), its first consumer.
import type { whoseMove } from '../whoseMove/whoseMove';

const MAX_CONFIDENCE = { own: 5, opponent: 2 };

export const maxConfidence = (mover: ReturnType<typeof whoseMove>): number =>
  MAX_CONFIDENCE[mover];
