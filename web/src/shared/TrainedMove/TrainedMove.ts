import type { Side } from '../Side/Side';

// A move the user answered in training. path runs from the start up to and including the move.
export type TrainedMove = {
  side: Side;
  startFen: string;
  path: string[];
  correct: boolean;
};
