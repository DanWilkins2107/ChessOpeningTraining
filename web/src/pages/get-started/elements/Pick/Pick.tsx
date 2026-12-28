import { Link } from 'react-router-dom';
import { SIGN_UP_ROUTE_PATH } from '../../../(auth)/sign-up/router.constants';
import {
  ENDGAMES,
  OPENINGS,
} from '../../../../shared/readyMadeMoveTrees/readyMadeMoveTrees.constants';
import type { RatingLevel } from '../../../../shared/readyMadeMoveTrees/readyMadeMoveTrees.constants';
import { TreeCard } from './elements/TreeCard/TreeCard';
import './Pick.css';

const TREES_WITH_KIND = [
  ...OPENINGS.map((tree) => ({ kind: 'Opening', tree })),
  ...ENDGAMES.map((tree) => ({ kind: 'Endgame', tree })),
];

type PickProps = { level: RatingLevel; onNext: (treeId: string) => void };

export function Pick({ level, onNext }: PickProps) {
  const offeredTrees = TREES_WITH_KIND.filter(({ tree }) =>
    tree.levels.includes(level),
  );
  return (
    <div className="pick">
      <h1>Pick your first move tree</h1>
      <ul className="pick-trees">
        {offeredTrees.map(({ kind, tree }) => (
          <li key={tree.id}>
            <TreeCard kind={kind} tree={tree} onPick={() => onNext(tree.id)} />
          </li>
        ))}
      </ul>
      <Link to={SIGN_UP_ROUTE_PATH} className="pick-skip">
        Skip to sign up
      </Link>
    </div>
  );
}
