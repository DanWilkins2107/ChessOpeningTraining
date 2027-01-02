import type { TestLineResult } from '../../../../../../shared/TestLineResult/TestLineResult';

export type SavedProgress = {
  line_index: number;
  move_index: number;
  results: (TestLineResult & {
    correctMoves: string[];
    missed: boolean;
  })[];
};
