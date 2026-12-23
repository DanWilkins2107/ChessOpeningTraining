import { LoadBoundary } from '../../shared/LoadBoundary/LoadBoundary';
import { HomeCards } from './elements/HomeCards/HomeCards';
import { RepertoireList } from './elements/RepertoireList/RepertoireList';
import { RepertoireLoadError } from './elements/RepertoireLoadError/RepertoireLoadError';
import { RepertoireLoading } from './elements/RepertoireLoading/RepertoireLoading';
import './page.css';

export function Repertoire() {
  return (
    <div className="repertoire-page">
      <h1 className="repertoire-page-heading">Home</h1>
      <div className="repertoire-cards">
        <HomeCards />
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
