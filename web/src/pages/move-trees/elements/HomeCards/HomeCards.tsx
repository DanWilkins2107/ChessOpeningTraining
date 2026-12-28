import { Suspense } from 'react';
import { ErrorBoundary } from 'react-error-boundary';
import { DailyTest } from './elements/DailyTest/DailyTest';
import { DailyTestLoadError } from './elements/DailyTestLoadError/DailyTestLoadError';
import { HomeCardsLoading } from './elements/HomeCardsLoading/HomeCardsLoading';
import { HomeCardsPrefetch } from './elements/HomeCardsPrefetch/HomeCardsPrefetch';
import { MoveTreesTrainCard } from './elements/MoveTreesTrainCard/MoveTreesTrainCard';
import { TrainCardLoadError } from './elements/TrainCardLoadError/TrainCardLoadError';

export function HomeCards() {
  return (
    <Suspense fallback={<HomeCardsLoading />}>
      <HomeCardsPrefetch>
        <ErrorBoundary fallback={<TrainCardLoadError />}>
          <MoveTreesTrainCard />
        </ErrorBoundary>
        <ErrorBoundary fallback={<DailyTestLoadError />}>
          <DailyTest />
        </ErrorBoundary>
      </HomeCardsPrefetch>
    </Suspense>
  );
}
