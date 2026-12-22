import { LoadBoundary } from '../../shared/LoadBoundary/LoadBoundary';
import { TrainCard } from './elements/TrainCard/TrainCard';
import { DailyTest } from './elements/DailyTest/DailyTest';
import { DailyTestLoadError } from './elements/DailyTestLoadError/DailyTestLoadError';
import { RepertoireList } from './elements/RepertoireList/RepertoireList';
import { RepertoireLoadError } from './elements/RepertoireLoadError/RepertoireLoadError';
import { RepertoireLoading } from './elements/RepertoireLoading/RepertoireLoading';
import './page.css';

export function Repertoire() {
  return (
    <div className="repertoire-page">
      <h1 className="repertoire-page-heading">Home</h1>
      <div className="repertoire-cards">
        {/* Prototype: fake Train data until the Train card's data lands. */}
        <TrainCard daysSinceLastTrained={1} movesTrainedToday={0} />
        <LoadBoundary Loading={null} LoadError={DailyTestLoadError}>
          <DailyTest />
        </LoadBoundary>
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
