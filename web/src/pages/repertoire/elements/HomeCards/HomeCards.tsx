import { ErrorBoundary } from 'react-error-boundary';
import { usePrefetchQuery } from '@tanstack/react-query';
import { useAuthenticatedUser } from '../../../../shared/useAuthenticatedUser/useAuthenticatedUser';
import { DailyTest } from '../DailyTest/DailyTest';
import { dailyTestQuery } from '../dailyTestQuery/dailyTestQuery';
import { DailyTestLoadError } from '../DailyTestLoadError/DailyTestLoadError';
import { localDay } from '../localDay/localDay';
import { RepertoireTrainCard } from '../RepertoireTrainCard/RepertoireTrainCard';
import { TrainCardLoadError } from '../TrainCardLoadError/TrainCardLoadError';
import { trainingProgressQuery } from '../trainingProgressQuery/trainingProgressQuery';

// Both fetches start before either card suspends, so they run in parallel.
export function HomeCards() {
  const userId = useAuthenticatedUser().id;
  const today = localDay(new Date());
  usePrefetchQuery(trainingProgressQuery(userId, today));
  usePrefetchQuery(dailyTestQuery(userId, today));
  return (
    <>
      <ErrorBoundary fallback={<TrainCardLoadError />}>
        <RepertoireTrainCard />
      </ErrorBoundary>
      <ErrorBoundary fallback={<DailyTestLoadError />}>
        <DailyTest />
      </ErrorBoundary>
    </>
  );
}
