import type { PostgrestMaybeSingleResponse } from '@supabase/supabase-js';
import { supabase } from '../../../../supabase';
import type { DailyTestState } from '../../../DailyTestState/DailyTestState';
import { toDailyTestState } from '../../../toDailyTestState/toDailyTestState';

type DailyTestResponse = PostgrestMaybeSingleResponse<{
  line_index: number;
  score: number | null;
}>;

export async function fetchDailyTest(day: string): Promise<DailyTestState> {
  const { data, error }: DailyTestResponse = await supabase
    .from('daily_tests')
    .select('line_index, score')
    .eq('day', day)
    .maybeSingle();
  if (error) throw error;
  return data === null ? { status: 'not_started' } : toDailyTestState(data);
}
