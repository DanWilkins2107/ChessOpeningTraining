import type { PostgrestMaybeSingleResponse } from '@supabase/supabase-js';
import { supabase } from '../../../../../../../../supabase';

type TrainingDay = { day: string; moves_trained: number };

export async function fetchLastTrainingDay(today: string) {
  const { data, error }: PostgrestMaybeSingleResponse<TrainingDay> =
    await supabase
      .from('training_days')
      .select('day, moves_trained')
      // A later day can exist when the user trained in a timezone ahead of
      // this one.
      .lte('day', today)
      .order('day', { ascending: false })
      .limit(1)
      .maybeSingle();
  if (error) throw error;
  return data;
}
