import type { PostgrestMaybeSingleResponse } from '@supabase/supabase-js';
import { queryOptions } from '@tanstack/react-query';
import { supabase } from '../../../../../../supabase';
import { TRAINING_PROGRESS_QUERY_KEY } from './trainingProgressQuery.constants';

type TrainingDay = { day: string; moves_trained: number };

// A day after today can exist when the user trained in a timezone ahead of
// this one, so it is left out rather than counted as today.
async function fetchLastTrainingDay(today: string) {
  const { data, error }: PostgrestMaybeSingleResponse<TrainingDay> =
    await supabase
      .from('training_days')
      .select('day, moves_trained')
      .lte('day', today)
      .order('day', { ascending: false })
      .limit(1)
      .maybeSingle();
  if (error) throw error;
  return data;
}

export const trainingProgressQuery = (userId: string, today: string) =>
  queryOptions({
    queryKey: [TRAINING_PROGRESS_QUERY_KEY, userId, today],
    queryFn: () => fetchLastTrainingDay(today),
  });
