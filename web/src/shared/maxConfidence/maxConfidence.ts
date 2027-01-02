import type { whoseMove } from '../whoseMove/whoseMove.ts';
import { MAX_CONFIDENCE } from './maxConfidence.constants.ts';

export const maxConfidence = (mover: ReturnType<typeof whoseMove>): number =>
  MAX_CONFIDENCE[mover];
