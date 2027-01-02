import { testScore } from '../../../../../../../../elements/testScore/testScore';
import { DAILY_TEST_LINES } from '../../../../../../../../shared/dailyTestLines/dailyTestLines.constants';
import { supabase } from '../../../../../../../../supabase';
import type { SavedProgress } from '../../../../shared/SavedProgress/SavedProgress';

// Returns the score saved: null until every line is done.
export async function saveProgress(
  day: string,
  { line_index, move_index, results }: SavedProgress,
) {
  const score = line_index === DAILY_TEST_LINES ? testScore(results) : null;
  const { error } = await supabase
    .from('daily_tests')
    .update({ line_index, move_index, results, score })
    .eq('day', day);
  if (error) throw error;
  return score;
}
