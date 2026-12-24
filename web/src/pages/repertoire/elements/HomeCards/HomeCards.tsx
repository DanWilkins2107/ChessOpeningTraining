import { Suspense } from 'react';
import { ErrorBoundary } from 'react-error-boundary';
import { DailyTest } from './elements/DailyTest/DailyTest';
import { DailyTestLoadError } from './elements/DailyTestLoadError/DailyTestLoadError';
import { HomeCardsLoading } from './elements/HomeCardsLoading/HomeCardsLoading';
import { HomeCardsPrefetch } from './elements/HomeCardsPrefetch/HomeCardsPrefetch';
import { RepertoireTrainCard } from './elements/RepertoireTrainCard/RepertoireTrainCard';
import { TrainCardLoadError } from './elements/TrainCardLoadError/TrainCardLoadError';

// One Suspense shows the cards together; each still fails on its own.
export function HomeCards() {
  return (
    <Suspense fallback={<HomeCardsLoading />}>
      <HomeCardsPrefetch>
        <ErrorBoundary fallback={<TrainCardLoadError />}>
          <RepertoireTrainCard />
        </ErrorBoundary>
        <ErrorBoundary fallback={<DailyTestLoadError />}>
          <DailyTest />
        </ErrorBoundary>
      </HomeCardsPrefetch>
    </Suspense>
  );
}
