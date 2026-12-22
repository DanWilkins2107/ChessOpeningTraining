import { Suspense } from 'react';
import { ErrorBoundary } from 'react-error-boundary';
import { LoadBoundary } from '../../shared/LoadBoundary/LoadBoundary';
import { DailyTest } from './elements/DailyTest/DailyTest';
import { DailyTestLoadError } from './elements/DailyTestLoadError/DailyTestLoadError';
import { HomeCardsLoading } from './elements/HomeCardsLoading/HomeCardsLoading';
import { RepertoireList } from './elements/RepertoireList/RepertoireList';
import { RepertoireLoadError } from './elements/RepertoireLoadError/RepertoireLoadError';
import { RepertoireLoading } from './elements/RepertoireLoading/RepertoireLoading';
import { RepertoireTrainCard } from './elements/RepertoireTrainCard/RepertoireTrainCard';
import { TrainCardLoadError } from './elements/TrainCardLoadError/TrainCardLoadError';
import './page.css';

export function Repertoire() {
  return (
    <div className="repertoire-page">
      <h1 className="repertoire-page-heading">Home</h1>
      {/* One Suspense for both cards, so they show together; each still
          fails on its own. */}
      <div className="repertoire-cards">
        <Suspense fallback={<HomeCardsLoading />}>
          <ErrorBoundary fallback={<TrainCardLoadError />}>
            <RepertoireTrainCard />
          </ErrorBoundary>
          <ErrorBoundary fallback={<DailyTestLoadError />}>
            <DailyTest />
          </ErrorBoundary>
        </Suspense>
      </div>
      <section className="repertoire">
        <LoadBoundary
          Loading={RepertoireLoading}
          LoadError={RepertoireLoadError}
        >
          <RepertoireList />
        </LoadBoundary>
      </section>
    </div>
  );
}
