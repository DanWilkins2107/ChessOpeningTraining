import type { Side } from '../Side/Side.ts';

export type Exercise = {
  type: 'line' | 'split' | 'ownSplit' | 'otherColour';
  side: Side;
  startFen: string;
  path: string[];
};
