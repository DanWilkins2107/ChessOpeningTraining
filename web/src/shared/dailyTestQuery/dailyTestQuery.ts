import type { PostgrestMaybeSingleResponse } from '@supabase/supabase-js';
import { queryOptions } from '@tanstack/react-query';
import { supabase } from '../../supabase';
import type { DailyTestState } from '../DailyTestState/DailyTestState';
import { toDailyTestState } from '../toDailyTestState/toDailyTestState';
import { DAILY_TEST_QUERY_KEY } from './dailyTestQuery.constants';

type DailyTestResponse = PostgrestMaybeSingleResponse<{
  line_index: number;
  score: number | null;
}>;

async function fetchDailyTest(day: string): Promise<DailyTestState> {
  const { data, error }: DailyTestResponse = await supabase
    .from('daily_tests')
    .select('line_index, score')
    .eq('day', day)
    .maybeSingle();
  if (error) throw error;
  return data === null ? { status: 'not_started' } : toDailyTestState(data);
}

export const dailyTestQuery = (userId: string, day: string) =>
  queryOptions({
    queryKey: [DAILY_TEST_QUERY_KEY, userId, day],
    queryFn: () => fetchDailyTest(day),
  });
