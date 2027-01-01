import { Link } from 'react-router-dom';
import { SIGN_IN_ROUTE_PATH } from '../../../(auth)/sign-in/router.constants';
import { SIGN_UP_ROUTE_PATH } from '../../../(auth)/sign-up/router.constants';
import type { ReadyMadeMoveTree } from '../../../../shared/readyMadeMoveTrees/readyMadeMoveTrees.constants';
import { withPickedMoveTree } from '../../../../shared/withPickedMoveTree/withPickedMoveTree';
import { MiniBoard } from '../../shared/MiniBoard/MiniBoard';
import './Done.css';

export function Done({ tree }: { tree: ReadyMadeMoveTree }) {
  return (
    <div className="done">
      <div className="done-board">
        <MiniBoard tree={tree} />
      </div>
      <div className="done-text">
        <h1>Great job!</h1>
        <p>
          Sign up for free to keep training your <strong>{tree.name}</strong>.
        </p>
        <Link
          to={withPickedMoveTree(SIGN_UP_ROUTE_PATH, tree)}
          className="done-sign-up"
        >
          Sign up for free
        </Link>
        <p className="done-sign-in">
          Have an account?{' '}
          <Link to={withPickedMoveTree(SIGN_IN_ROUTE_PATH, tree)}>Sign in</Link>
        </p>
      </div>
    </div>
  );
}
