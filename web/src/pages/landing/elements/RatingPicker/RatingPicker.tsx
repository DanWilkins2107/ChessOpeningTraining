import { Link, NavLink } from 'react-router-dom';
import { PIECES } from '../../../../shared/pieces/pieces.constants';
import { ROOT_ROUTE_PATH } from '../../../router.constants';
import { RATING_LEVELS } from '../../router.constants';
import { useDocking } from './elements/useDocking/useDocking';
import './RatingPicker.css';

type RatingPickerProps = { picked: boolean; onPick: () => void };

export function RatingPicker({ picked, onPick }: RatingPickerProps) {
  const { slot, oval, docked } = useDocking();

  return (
    <div className="rating-picker">
      <h2>What&rsquo;s your rating?</h2>
      <p className="rating-picker-note">On chess.com</p>
      <div ref={slot} className="rating-picker-slot">
        <nav
          ref={oval}
          className="rating-picker-oval"
          data-docked={docked}
          aria-label="Your rating"
          tabIndex={-1}
        >
          {RATING_LEVELS.map(({ path, label, piece }) => (
            <NavLink
              key={path}
              to={path}
              className="rating-picker-choice"
              onClick={onPick}
            >
              <img
                src={PIECES[piece].image}
                alt=""
                className="rating-picker-piece"
              />
              {label}
            </NavLink>
          ))}
          {picked && (
            <Link
              to={ROOT_ROUTE_PATH}
              className="rating-picker-clear"
              aria-label="Clear your rating"
              // Clearing removes this link, which would drop keyboard focus.
              onClick={() => oval.current?.focus({ preventScroll: true })}
            >
              ✕
            </Link>
          )}
        </nav>
      </div>
    </div>
  );
}
