import { queryOptions } from '@tanstack/react-query';
import { DAILY_TEST_QUERY_KEY } from './dailyTestQuery.constants';
import { fetchDailyTest } from './elements/fetchDailyTest/fetchDailyTest';

export const dailyTestQuery = (userId: string, day: string) =>
  queryOptions({
    queryKey: [DAILY_TEST_QUERY_KEY, userId, day],
    queryFn: () => fetchDailyTest(day),
  });
