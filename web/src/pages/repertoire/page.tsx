import { LoadBoundary } from '../../shared/LoadBoundary/LoadBoundary';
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
        <LoadBoundary Loading={null} LoadError={DailyTestLoadError}>
          <DailyTest />
        </LoadBoundary>
      </div>
      <section className="repertoire">
        <h2 className="repertoire-title">Repertoire</h2>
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
