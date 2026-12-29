import { LoadBoundary } from '../../shared/LoadBoundary/LoadBoundary';
import { MoveTreesList } from './elements/MoveTreesList/MoveTreesList';
import { MoveTreesLoadError } from './elements/MoveTreesLoadError/MoveTreesLoadError';
import { MoveTreesLoading } from './elements/MoveTreesLoading/MoveTreesLoading';
import { StatusLine } from './elements/StatusLine/StatusLine';
import './page.css';

export function MoveTrees() {
  return (
    <div className="move-trees-page">
      <h1 className="move-trees-page-heading">Home</h1>
      <StatusLine />
      <section className="move-trees">
        <LoadBoundary Loading={MoveTreesLoading} LoadError={MoveTreesLoadError}>
          <MoveTreesList />
        </LoadBoundary>
      </section>
    </div>
  );
}
