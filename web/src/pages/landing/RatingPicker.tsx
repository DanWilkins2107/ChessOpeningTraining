import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { PIECES } from '../../shared/pieces/pieces.constants';
import { ROOT_ROUTE_PATH } from '../router.constants';
import { LEVELS, type Level } from './levels';
import './RatingPicker.css';

type RatingPickerProps = { picked?: Level; onPick: () => void };

// How far from the top of the screen the oval sits once docked. Matches the CSS.
const DOCK_TOP = 8;

// One oval. It scrolls up with the page until it reaches the top of the screen,
// then slides into the top right corner, shrinking as it goes.
export function RatingPicker({ picked, onPick }: RatingPickerProps) {
  const slot = useRef<HTMLDivElement>(null);
  const oval = useRef<HTMLElement>(null);
  const from = useRef<DOMRect>(null);
  const [docked, setDocked] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      if (!slot.current || !oval.current) return;
      from.current = oval.current.getBoundingClientRect();
      setDocked(slot.current.getBoundingClientRect().top < DOCK_TOP);
    };
    onScroll();
    addEventListener('scroll', onScroll, { passive: true });
    return () => removeEventListener('scroll', onScroll);
  }, []);

  // Slide from where it was. Its size changes with CSS transitions, so measure
  // from the edge that stays put: the right when docked, the middle when not.
  useLayoutEffect(() => {
    const was = from.current;
    if (!was || !oval.current) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const now = oval.current.getBoundingClientRect();
    const x = docked
      ? was.right - now.right
      : was.left + was.width / 2 - (now.left + now.width / 2);
    oval.current.animate(
      [
        { transform: `translate(${x}px, ${was.top - now.top}px)` },
        { transform: 'none' },
      ],
      { duration: 450, easing: 'cubic-bezier(0.3, 0, 0.2, 1)' },
    );
  }, [docked]);

  return (
    <div className="rating">
      <h2>What&rsquo;s your rating?</h2>
      <p>On chess.com</p>
      <div ref={slot} className="rating-slot">
        <nav
          ref={oval}
          className="rating-oval"
          data-docked={docked}
          aria-label="Your rating"
        >
          {LEVELS.map((level) => (
            <Link
              key={level.path}
              to={level.path}
              className="rating-choice"
              aria-current={level === picked ? 'page' : undefined}
              onClick={onPick}
            >
              <img src={PIECES[level.piece].image} alt="" />
              {level.label}
            </Link>
          ))}
          {picked && (
            <Link
              to={ROOT_ROUTE_PATH}
              className="rating-clear"
              aria-label="Clear your rating"
            >
              ✕
            </Link>
          )}
        </nav>
      </div>
    </div>
  );
}
