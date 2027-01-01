import { createQueryClient } from '../../../elements/createQueryClient/createQueryClient';
import { authUserQuery } from '../../../shared/authUserQuery/authUserQuery';
import { dailyTestQuery } from '../../../shared/dailyTestQuery/dailyTestQuery';
import type { DailyTestState } from '../../../shared/DailyTestState/DailyTestState';
import { localDay } from '../../../shared/localDay/localDay';
import { buildUser } from '../../../tests-shared/buildUser';
import { trainingProgressQuery } from '../elements/HomeStatus/shared/trainingProgressQuery/trainingProgressQuery';

/** A client that has already loaded the user, today's test and last training. */
export function homeStatusClient(
  test: DailyTestState,
  lastTrainingDay: { day: string; moves_trained: number } | null = null,
) {
  const client = createQueryClient();
  const user = buildUser();
  const today = localDay(new Date());
  client.setQueryData(authUserQuery.queryKey, user);
  client.setQueryData(dailyTestQuery(user.id, today).queryKey, test);
  client.setQueryData(
    trainingProgressQuery(user.id, today).queryKey,
    lastTrainingDay,
  );
  return client;
}
