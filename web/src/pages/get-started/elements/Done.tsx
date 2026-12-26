import { Link } from 'react-router-dom';
import { SIGN_IN_ROUTE_PATH } from '../../(auth)/sign-in/router.constants';
import { SIGN_UP_ROUTE_PATH } from '../../(auth)/sign-up/router.constants';
import { MiniBoard } from './MiniBoard';
import type { Score } from './Train';
import type { StarterTree } from './trees';

export function Done({ tree, score }: { tree: StarterTree; score?: Score }) {
  return (
    <section className="gs-narrow">
      <h1>Great job!</h1>
      <p className="gs-lead">
        You built your first move tree and trained it. A little practice each
        day, and you&rsquo;ll still know it in a real game.
      </p>
      <div className="gs-done">
        <div className="gs-done-tree">
          <MiniBoard tree={tree} />
          <div>
            <strong>{tree.name}</strong>
            <p className="gs-muted">{tree.lines.length} lines</p>
            {score && (
              <p className="gs-done-score">
                {score.right} of {score.total} moves right first time
              </p>
            )}
          </div>
        </div>
        <h2>Sign up free to keep going</h2>
        <ul>
          <li>Keep this move tree and add to it</li>
          <li>Practise the moves you miss until they stick</li>
          <li>Take a short test each day</li>
        </ul>
        <Link to={SIGN_UP_ROUTE_PATH} className="button gs-sign-up">
          Sign up free
        </Link>
        <p className="gs-muted">
          Have an account? <Link to={SIGN_IN_ROUTE_PATH}>Sign in</Link>
        </p>
      </div>
    </section>
  );
}
