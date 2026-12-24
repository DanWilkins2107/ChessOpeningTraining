import { Suspense } from 'react';
import { LoadBoundary } from '../../shared/LoadBoundary/LoadBoundary';
import { HomeCards } from './elements/HomeCards/HomeCards';
import { HomeCardsLoading } from './elements/HomeCardsLoading/HomeCardsLoading';
import { RepertoireList } from './elements/RepertoireList/RepertoireList';
import { RepertoireLoadError } from './elements/RepertoireLoadError/RepertoireLoadError';
import { RepertoireLoading } from './elements/RepertoireLoading/RepertoireLoading';
import './page.css';

export function Repertoire() {
  return (
    <div className="repertoire-page">
      <h1 className="repertoire-page-heading">Home</h1>
      <div className="repertoire-cards">
        {/* One Suspense shows the cards together; each still fails on its own. */}
        <Suspense fallback={<HomeCardsLoading />}>
          <HomeCards />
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
