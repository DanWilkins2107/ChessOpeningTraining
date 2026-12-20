import type { PostgrestMaybeSingleResponse } from '@supabase/supabase-js';
import { useSuspenseQuery } from '@tanstack/react-query';
import { localDay } from '../localDay/localDay';
import { useAuthenticatedUser } from '../../../../shared/useAuthenticatedUser/useAuthenticatedUser';
import { supabase } from '../../../../supabase';
import { trainingProgress } from '../trainingProgress/trainingProgress';
import { TRAINING_PROGRESS_QUERY_KEY } from './useTrainingProgress.constants';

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

export function useTrainingProgress() {
  const userId = useAuthenticatedUser().id;
  const today = localDay(new Date());
  const { data } = useSuspenseQuery({
    queryKey: [TRAINING_PROGRESS_QUERY_KEY, userId, today],
    queryFn: () => fetchLastTrainingDay(today),
  });
  return trainingProgress(data, today);
}
