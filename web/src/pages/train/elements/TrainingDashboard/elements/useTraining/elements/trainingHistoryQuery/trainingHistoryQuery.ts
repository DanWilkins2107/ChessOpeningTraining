import { queryOptions } from '@tanstack/react-query';
import { supabase } from '../../../../../../../../supabase';
import { z } from '../../../../../../../../z';
import { TRAINING_HISTORY_QUERY_KEY } from './trainingHistoryQuery.constants';

const trainingHistorySchema = z.object({
  moves_trained_by_day: z.array(z.int()),
  daily_test_scores: z.array(z.int().nullable()),
  accuracy: z.int().nullable(),
  streak_days: z.int(),
});

async function fetchTrainingHistory(today: string) {
  const { data, error } = await supabase.rpc('get_training_history', {
    today,
  });
  if (error) throw error;
  return trainingHistorySchema.parse(data);
}

export const trainingHistoryQuery = (userId: string, today: string) =>
  queryOptions({
    queryKey: [TRAINING_HISTORY_QUERY_KEY, userId, today],
    queryFn: () => fetchTrainingHistory(today),
  });
