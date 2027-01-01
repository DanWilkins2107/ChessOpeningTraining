import { supabase } from '../../../../../../../../../../supabase';
import { trainingHistorySchema } from './elements/trainingHistorySchema/trainingHistorySchema';

export async function fetchTrainingHistory(today: string) {
  const { data, error } = await supabase.rpc('get_training_history', {
    today,
  });
  if (error) throw error;
  return trainingHistorySchema.parse(data);
}
