import type { Side } from '../Side/Side';

export type TrainedMove = {
  side: Side;
  startFen: string;
  path: string[];
  correct: boolean;
};
