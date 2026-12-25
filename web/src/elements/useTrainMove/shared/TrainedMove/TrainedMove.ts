// fallow-ignore-file unused-file -- aaf71c83 2027-01-29 landed ahead of the training session (aaf71c83), its first consumer.
import type { Side } from '../../../../shared/Side/Side';

// A move the user answered in training. path runs from the start up to and including the move.
export type TrainedMove = {
  side: Side;
  startFen: string;
  path: string[];
  correct: boolean;
};
