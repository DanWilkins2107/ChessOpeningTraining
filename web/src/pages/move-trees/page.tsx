import { LoadBoundary } from '../../shared/LoadBoundary/LoadBoundary';
import { HomeCards } from './elements/HomeCards/HomeCards';
import { HomeFeedbackLink } from './elements/HomeFeedbackLink/HomeFeedbackLink';
import { MoveTreesList } from './elements/MoveTreesList/MoveTreesList';
import { MoveTreesLoadError } from './elements/MoveTreesLoadError/MoveTreesLoadError';
import { MoveTreesLoading } from './elements/MoveTreesLoading/MoveTreesLoading';
import './page.css';

export function MoveTrees() {
  return (
    <div className="move-trees-page">
      <h1 className="move-trees-page-heading">Home</h1>
      <div className="move-trees-cards">
        <HomeCards />
      </div>
      <HomeFeedbackLink />
      <section className="move-trees">
        <LoadBoundary Loading={MoveTreesLoading} LoadError={MoveTreesLoadError}>
          <MoveTreesList />
        </LoadBoundary>
      </section>
    </div>
  );
}
