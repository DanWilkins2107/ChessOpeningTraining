import { useQuery, useQueryClient } from '@tanstack/react-query';
import { dailyTestQuery } from '../../../../../../shared/dailyTestQuery/dailyTestQuery';
import { savesFinished } from '../../../../../../shared/savesFinished/savesFinished';
import { toDailyTestState } from '../../../../../../shared/toDailyTestState/toDailyTestState';
import { useAuthenticatedUser } from '../../../../../../shared/useAuthenticatedUser/useAuthenticatedUser';
import type { StartedTest } from '../../shared/StartedTest/StartedTest';
import { todaysTestKey } from '../../shared/todaysTestKey/todaysTestKey';
import { startDailyTest } from './elements/startDailyTest/startDailyTest';

export function useTodaysTest(day: string): StartedTest | null | undefined {
  const userId = useAuthenticatedUser().id;
  const queryClient = useQueryClient();
  const key = todaysTestKey(userId, day);
  const { data, error, isFetchedAfterMount, fetchStatus } = useQuery({
    queryKey: key,
    queryFn: async () => {
      await savesFinished(queryClient, key);
      const test = await startDailyTest(day);
      if (test)
        queryClient.setQueryData(
          dailyTestQuery(userId, day).queryKey,
          toDailyTestState(test),
        );
      return test;
    },
    networkMode: 'always',
    refetchOnMount: 'always',
    staleTime: Infinity,
  });

  if (error && fetchStatus === 'idle') throw error;

  return isFetchedAfterMount && fetchStatus === 'idle' ? data : undefined;
}
