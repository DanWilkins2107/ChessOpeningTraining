import type { DailyTestState } from '../DailyTestState/DailyTestState';

type SavedTest = { line_index: number; score: number | null };

export const toDailyTestState = ({
  line_index,
  score,
}: SavedTest): DailyTestState =>
  score === null
    ? { status: 'in_progress', linesDone: line_index }
    : { status: 'done', score };
