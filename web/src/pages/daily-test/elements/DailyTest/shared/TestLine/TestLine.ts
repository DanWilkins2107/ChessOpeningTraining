import type { Exercise } from '../../../../../../shared/Exercise/Exercise';

// The same shape as the lines the start-daily-test edge function saves.
export type TestLine =
  | (Exercise & { type: 'line' | 'otherColour'; askedMoveIndexes: number[] })
  | (Exercise & { type: 'split' | 'ownSplit'; replies: string[] });
