import { Suspense } from 'react';
import { ErrorBoundary } from 'react-error-boundary';
import { usePrefetchQuery } from '@tanstack/react-query';
import { useAuthenticatedUser } from '../../../../shared/useAuthenticatedUser/useAuthenticatedUser';
import { DailyTest } from './elements/DailyTest/DailyTest';
import { dailyTestQuery } from './shared/dailyTestQuery/dailyTestQuery';
import { DailyTestLoadError } from './elements/DailyTestLoadError/DailyTestLoadError';
import { HomeCardsLoading } from './elements/HomeCardsLoading/HomeCardsLoading';
import { localDay } from '../../../../shared/localDay/localDay';
import { RepertoireTrainCard } from './elements/RepertoireTrainCard/RepertoireTrainCard';
import { TrainCardLoadError } from './elements/TrainCardLoadError/TrainCardLoadError';
import { trainingProgressQuery } from './shared/trainingProgressQuery/trainingProgressQuery';

// Both fetches start before either card suspends, so they run in parallel.
function Cards() {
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

// One Suspense shows the cards together; each still fails on its own.
export function HomeCards() {
  return (
    <Suspense fallback={<HomeCardsLoading />}>
      <Cards />
    </Suspense>
  );
}
