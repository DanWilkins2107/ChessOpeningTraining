import { Link } from 'react-router-dom';
import { linePosition } from '../../../../shared/linePosition/linePosition';
import type { MoveNode } from '../../../../shared/MoveNode/MoveNode';
import { PIECES } from '../../../../shared/pieces/pieces.constants';
import { Side } from '../../../../shared/Side/Side';
import { SIGN_IN_ROUTE_PATH } from '../../../(auth)/sign-in/router.constants';
import { SIGN_UP_ROUTE_PATH } from '../../../(auth)/sign-up/router.constants';
import type { ReadyMadeMoveTree } from '../../shared/readyMadeMoveTrees/readyMadeMoveTrees.constants';
import '../../../../shared/Button/Button.css';
import './Done.css';

export function Done({ tree }: { tree: ReadyMadeMoveTree }) {
  return (
    <div className="done">
      <div className="done-board-frame">
        <FinishedBoard tree={tree} />
        <svg className="done-tick" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M6 12.5l4 4 8-9" />
        </svg>
      </div>
      <div className="done-text">
        <h1>Great job!</h1>
        <p>
          Sign up free to keep training your <strong>{tree.name}</strong>.
        </p>
        <Link to={SIGN_UP_ROUTE_PATH} className="button done-sign-up">
          Sign up free
        </Link>
        <p className="done-sign-in">
          Have an account? <Link to={SIGN_IN_ROUTE_PATH}>Sign in</Link>
        </p>
      </div>
    </div>
  );
}

// The position at the end of the line they trained.
function FinishedBoard({ tree }: { tree: ReadyMadeMoveTree }) {
  const squares = linePosition(mainLine(tree.moves), tree.startFen)
    .value.split(' ')[0]
    .replaceAll('/', '')
    .replace(/\d/g, (empty) => ' '.repeat(Number(empty)))
    .split('')
    .map((piece, i) => ({ piece, dark: (Math.floor(i / 8) + i) % 2 === 1 }));
  if (tree.side === Side.Black) squares.reverse();
  return (
    <div className="done-board" aria-hidden="true">
      {squares.map(({ piece, dark }, i) => (
        <span key={i} data-dark={dark}>
          {piece !== ' ' && <img src={PIECES[piece].image} alt="" />}
        </span>
      ))}
    </div>
  );
}

const mainLine = ([first]: MoveNode[]): string[] =>
  first ? [first.san, ...mainLine(first.children)] : [];
