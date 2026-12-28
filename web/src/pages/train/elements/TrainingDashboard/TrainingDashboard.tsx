import { useSuspenseQueries } from '@tanstack/react-query';
import { dailyTestQuery } from '../../../../shared/dailyTestQuery/dailyTestQuery';
import { localDay } from '../../../../shared/localDay/localDay';
import { useAuthenticatedUser } from '../../../../shared/useAuthenticatedUser/useAuthenticatedUser';
import { TrainingCards } from '../../shared/TrainingCards/TrainingCards';
import { trainingHistoryQuery } from './elements/trainingHistoryQuery/trainingHistoryQuery';

export function TrainingDashboard() {
  const userId = useAuthenticatedUser().id;
  const today = localDay(new Date());
  const [{ data: dailyTest }, { data: history }] = useSuspenseQueries({
    queries: [
      dailyTestQuery(userId, today),
      trainingHistoryQuery(userId, today),
    ],
  });

  return (
    <TrainingCards
      training={{
        dailyTest,
        moves: history.moves_trained_by_day,
        scores: history.daily_test_scores,
        accuracy: history.accuracy,
        streakDays: history.streak_days,
      }}
    />
  );
}
