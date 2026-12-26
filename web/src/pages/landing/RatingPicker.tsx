import { Link } from 'react-router-dom';
import { PIECES } from '../../shared/pieces/pieces.constants';
import { ROOT_ROUTE_PATH } from '../router.constants';
import { LEVELS, type Level } from './levels';

type RatingPickerProps = { picked?: Level; onPick: () => void };

export function RatingPicker({ picked, onPick }: RatingPickerProps) {
  return (
    <nav className="rating-picker" aria-labelledby="rating-picker-title">
      <div className="rating-picker-ask">
        <h2 id="rating-picker-title">What&rsquo;s your rating?</h2>
        <p>
          On chess.com
          {picked && (
            <>
              {' · '}
              <Link to={ROOT_ROUTE_PATH}>Clear</Link>
            </>
          )}
        </p>
      </div>
      <ul>
        {LEVELS.map((level) => (
          <li key={level.path}>
            <Link
              to={level.path}
              aria-current={level === picked ? 'page' : undefined}
              onClick={onPick}
            >
              <img src={PIECES[level.piece].image} alt="" />
              {level.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
