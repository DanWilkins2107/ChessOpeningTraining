import { useQuery, useQueryClient } from '@tanstack/react-query';
import { dailyTestQuery } from '../../../../../../shared/dailyTestQuery/dailyTestQuery';
import { savesFinished } from '../../../../../../shared/savesFinished/savesFinished';
import { toDailyTestState } from '../../../../../../shared/toDailyTestState/toDailyTestState';
import { useAuthenticatedUser } from '../../../../../../shared/useAuthenticatedUser/useAuthenticatedUser';
import { supabase } from '../../../../../../supabase';
import type { StartedTest } from '../../shared/StartedTest/StartedTest';
import { todaysTestKey } from '../../shared/todaysTestKey/todaysTestKey';

async function startDailyTest(day: string) {
  const { data, error } = await supabase.functions.invoke<{
    test: StartedTest | null;
  }>('start-daily-test', { body: { day } });
  if (data === null) throw error;
  return data.test;
}

// undefined while loading, null when there are no moves to test.
export function useTodaysTest(day: string): StartedTest | null | undefined {
  const userId = useAuthenticatedUser().id;
  const queryClient = useQueryClient();
  const key = todaysTestKey(userId, day);
  const { data, error, isFetchedAfterMount, fetchStatus } = useQuery({
    queryKey: key,
    queryFn: async () => {
      await savesFinished(queryClient, key);
      const test = await startDailyTest(day);
      // Starting a test changes its card on the home and Training pages.
      if (test)
        queryClient.setQueryData(
          dailyTestQuery(userId, day).queryKey,
          toDailyTestState(test),
        );
      return test;
    },
    // Fail while offline, rather than loading until back online.
    networkMode: 'always',
    refetchOnMount: 'always',
    // No refetches after that: one would replace a test being played.
    staleTime: Infinity,
  });

  // Not throwOnError: it stops a failed load being retried on the next visit.
  if (error && fetchStatus === 'idle') throw error;

  // Never a cached test: its progress may be older than the stored one's.
  return isFetchedAfterMount && fetchStatus === 'idle' ? data : undefined;
}
