import { LoadBoundary } from '../../shared/LoadBoundary/LoadBoundary';
import { HomeStatus } from './elements/HomeStatus/HomeStatus';
import { MoveTreesList } from './elements/MoveTreesList/MoveTreesList';
import { MoveTreesLoadError } from './elements/MoveTreesLoadError/MoveTreesLoadError';
import { MoveTreesLoading } from './elements/MoveTreesLoading/MoveTreesLoading';
import './page.css';

export function MoveTrees() {
  return (
    <div className="move-trees-page">
      <h1 className="move-trees-page-heading">Home</h1>
      <HomeStatus />
      <section className="move-trees">
        <LoadBoundary Loading={MoveTreesLoading} LoadError={MoveTreesLoadError}>
          <MoveTreesList />
        </LoadBoundary>
      </section>
    </div>
  );
}
