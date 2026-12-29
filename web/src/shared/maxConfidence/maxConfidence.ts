import type { whoseMove } from '../whoseMove/whoseMove.ts';

const MAX_CONFIDENCE = { own: 5, opponent: 2 };

export const maxConfidence = (mover: ReturnType<typeof whoseMove>): number =>
  MAX_CONFIDENCE[mover];
