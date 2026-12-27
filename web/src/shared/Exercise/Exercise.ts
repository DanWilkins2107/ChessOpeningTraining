import type { Side } from '../Side/Side';

export type Exercise = {
  type: 'line' | 'split' | 'ownSplit' | 'otherColour';
  side: Side;
  startFen: string;
  path: string[];
};
