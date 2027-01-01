import type { Exercise } from '../../../web/src/shared/Exercise/Exercise.ts';

export type TestLine =
  | (Exercise & {
      type: 'line' | 'otherColour';
      askedMoveIndexes: number[];
    })
  | (Exercise & {
      type: 'split' | 'ownSplit';
      replies: string[];
    });
