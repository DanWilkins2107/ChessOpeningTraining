import { useSuspenseQuery } from '@tanstack/react-query';
import { useAuthenticatedUser } from '../../../../../../../../shared/useAuthenticatedUser/useAuthenticatedUser';
import { dailyTestQuery } from '../../../../../../../../shared/dailyTestQuery/dailyTestQuery';
import { localDay } from '../../../../../../../../shared/localDay/localDay';

export function useDailyTest() {
  const userId = useAuthenticatedUser().id;
  return useSuspenseQuery(dailyTestQuery(userId, localDay(new Date()))).data;
}
