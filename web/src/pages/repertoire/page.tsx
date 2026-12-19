import { LoadBoundary } from '../../shared/LoadBoundary/LoadBoundary';
import { RepertoireList } from './elements/RepertoireList/RepertoireList';
import { RepertoireLoadError } from './elements/RepertoireLoadError/RepertoireLoadError';
import { RepertoireLoading } from './elements/RepertoireLoading/RepertoireLoading';
import { RepertoireTrainCard } from './elements/RepertoireTrainCard/RepertoireTrainCard';
import { TrainCardLoadError } from './elements/TrainCardLoadError/TrainCardLoadError';
import { TrainCardLoading } from './elements/TrainCardLoading/TrainCardLoading';
import './page.css';

export function Repertoire() {
  return (
    <div className="repertoire-page">
      <div className="repertoire-cards">
        <LoadBoundary Loading={TrainCardLoading} LoadError={TrainCardLoadError}>
          <RepertoireTrainCard />
        </LoadBoundary>
      </div>
      <section className="repertoire">
        <h1 className="repertoire-title">Repertoire</h1>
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
