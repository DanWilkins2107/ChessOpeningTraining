import type { PostgrestMaybeSingleResponse } from '@supabase/supabase-js';
import { useSuspenseQuery } from '@tanstack/react-query';
import { useAuthenticatedUser } from '../../../../shared/useAuthenticatedUser/useAuthenticatedUser';
import { supabase } from '../../../../supabase';
import type { DailyTestCardProps } from '../DailyTestCard/DailyTestCard';
import { localDay } from '../localDay/localDay';
import { DAILY_TEST_QUERY_KEY } from './useDailyTest.constants';

type DailyTestResponse = PostgrestMaybeSingleResponse<{
  line_index: number;
  score: number | null;
}>;

// No row means not started, a null score in progress, a score done.
async function fetchDailyTest(day: string): Promise<DailyTestCardProps> {
  const { data, error }: DailyTestResponse = await supabase
    .from('daily_tests')
    .select('line_index, score')
    .eq('day', day)
    .maybeSingle();
  if (error) throw error;
  if (data === null) return { status: 'not-started' };
  if (data.score === null)
    return { status: 'in-progress', linesDone: data.line_index };
  return { status: 'done', score: data.score };
}

export function useDailyTest() {
  const userId = useAuthenticatedUser().id;
  const day = localDay(new Date());
  return useSuspenseQuery({
    queryKey: [DAILY_TEST_QUERY_KEY, userId, day],
    queryFn: () => fetchDailyTest(day),
  }).data;
}
