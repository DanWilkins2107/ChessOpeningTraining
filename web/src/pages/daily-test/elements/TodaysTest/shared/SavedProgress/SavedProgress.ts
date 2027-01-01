import type { TestLineResult } from '../../../../../../shared/TestLineResult/TestLineResult';

// How far a daily test has got, as daily_tests stores it. A question with no outcome yet is unanswered.
export type SavedProgress = {
  line_index: number;
  // Questions answered in the current line.
  move_index: number;
  // One per line started.
  results: (TestLineResult & {
    // The right move for each question answered, in the same order as outcomes.
    correctMoves: string[];
    // The current question has had a wrong guess, so it can't be right first try.
    missed: boolean;
  })[];
};
