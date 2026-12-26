// fallow-ignore-file unused-file -- c5bbb354 2027-01-29 landed ahead of the exercise enumerations (c42b3cac), its first consumers.
import type { Side } from '../Side/Side';

export type Exercise = {
  type: 'line' | 'split' | 'ownSplit' | 'otherColour';
  side: Side;
  startFen: string;
  path: string[];
};
