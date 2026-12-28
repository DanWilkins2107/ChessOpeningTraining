import type { Side } from '../../../../../../shared/Side/Side';

export type TestLine = {
  name: string;
  side: Side;
  moves: string[];
  /** Moves already on the board when the line opens. The next is the user's. */
  startPly: number;
};
