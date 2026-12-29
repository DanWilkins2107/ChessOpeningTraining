import { useQuery } from '@tanstack/react-query';
import { dailyTestQuery } from '../../../../../../shared/dailyTestQuery/dailyTestQuery';
import type { DailyTestState } from '../../../../../../shared/DailyTestState/DailyTestState';
import { localDay } from '../../../../../../shared/localDay/localDay';
import { useUser } from '../../../../../../shared/useUser/useUser';
import type { TrainingHistory } from '../../shared/TrainingHistory/TrainingHistory';
import { trainingHistoryQuery } from './elements/trainingHistoryQuery/trainingHistoryQuery';

type Training =
  | { dailyTest: DailyTestState; history: TrainingHistory }
  // Still loading.
  | { dailyTest: null; history: null };

export function useTraining(): Training {
  // Nothing here suspends: a fallback would replace the Train links on load,
  // dropping keyboard focus from them.
  const userId = useUser()?.id;
  const today = localDay(new Date());
  const enabled = userId !== undefined;
  const dailyTest = useQuery({
    ...dailyTestQuery(String(userId), today),
    enabled,
  });
  const history = useQuery({
    ...trainingHistoryQuery(String(userId), today),
    enabled,
  });

  // Not throwOnError: it stops a failed load being retried on the next visit.
  if (dailyTest.isLoadingError) throw dailyTest.error;
  if (history.isLoadingError) throw history.error;

  if (!dailyTest.data || !history.data)
    return { dailyTest: null, history: null };
  return {
    dailyTest: dailyTest.data,
    history: {
      moves: history.data.moves_trained_by_day,
      scores: history.data.daily_test_scores,
      accuracy: history.data.accuracy,
      streakDays: history.data.streak_days,
    },
  };
}
