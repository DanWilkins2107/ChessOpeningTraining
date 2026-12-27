import { Link } from 'react-router-dom';
import { Side } from '../../../../shared/Side/Side';
import { SIGN_UP_ROUTE_PATH } from '../../../(auth)/sign-up/router.constants';
import {
  ENDGAMES,
  OPENINGS,
} from '../../shared/readyMadeMoveTrees/readyMadeMoveTrees.constants';
import type { RatingLevel } from '../../shared/readyMadeMoveTrees/readyMadeMoveTrees.constants';
import { MiniBoard } from './elements/MiniBoard/MiniBoard';
import './Pick.css';

type PickProps = { level: RatingLevel; onNext: (treeId: string) => void };

export function Pick({ level, onNext }: PickProps) {
  const offered = [...OPENINGS, ...ENDGAMES].filter(({ levels }) =>
    levels.includes(level),
  );
  return (
    <div className="pick">
      <h1>Pick your first move tree</h1>
      <ul className="pick-trees">
        {offered.map((tree) => (
          <li key={tree.id}>
            <button
              type="button"
              className="pick-tree"
              onClick={() => onNext(tree.id)}
            >
              <MiniBoard tree={tree} />
              <span className="pick-tree-text">
                <span className="pick-tree-kind">
                  {tree.startFen ? 'Endgame' : 'Opening'}
                </span>
                <strong className="pick-tree-name">{tree.name}</strong>
                <span className="pick-tree-side">
                  Play as {tree.side === Side.White ? 'White' : 'Black'}
                </span>
              </span>
            </button>
          </li>
        ))}
      </ul>
      <Link to={SIGN_UP_ROUTE_PATH} className="pick-skip">
        Skip
      </Link>
    </div>
  );
}
