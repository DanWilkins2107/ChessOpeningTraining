import type { PostgrestMaybeSingleResponse } from '@supabase/supabase-js';
import { queryOptions } from '@tanstack/react-query';
import { supabase } from '../../../../../../supabase';
import type { DailyTestState } from '../../../../../../shared/DailyTestState/DailyTestState';
import { DAILY_TEST_QUERY_KEY } from './dailyTestQuery.constants';

type DailyTestResponse = PostgrestMaybeSingleResponse<{
  line_index: number;
  score: number | null;
}>;

// No row means not started, a null score in progress, a score done.
async function fetchDailyTest(day: string): Promise<DailyTestState> {
  const { data, error }: DailyTestResponse = await supabase
    .from('daily_tests')
    .select('line_index, score')
    .eq('day', day)
    .maybeSingle();
  if (error) throw error;
  if (data === null) return { status: 'not_started' };
  if (data.score === null)
    return { status: 'in_progress', linesDone: data.line_index };
  return { status: 'done', score: data.score };
}

export const dailyTestQuery = (userId: string, day: string) =>
  queryOptions({
    queryKey: [DAILY_TEST_QUERY_KEY, userId, day],
    queryFn: () => fetchDailyTest(day),
  });
