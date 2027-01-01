import { supabase } from '../../../../../../../../supabase';
import type { SavedProgress } from '../../../../shared/SavedProgress/SavedProgress';

export async function saveProgress(
  day: string,
  { line_index, move_index, results }: SavedProgress,
) {
  const { error } = await supabase
    .from('daily_tests')
    .update({ line_index, move_index, results })
    .eq('day', day);
  if (error) throw error;
}
