import type { Exercise } from '../../../web/src/shared/Exercise/Exercise.ts';

// One of the ten in daily_tests.lines. It holds all the test needs, so editing a move tree doesn't change it.
export type TestLine =
  | (Exercise & {
      type: 'line' | 'otherColour';
      // Indexes in path of the moves asked.
      asked: number[];
    })
  | (Exercise & {
      type: 'split' | 'ownSplit';
      // The moves asked, each played after path.
      replies: string[];
    });
