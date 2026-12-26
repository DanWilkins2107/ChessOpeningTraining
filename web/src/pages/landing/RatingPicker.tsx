import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { PIECES } from '../../shared/pieces/pieces.constants';
import { ROOT_ROUTE_PATH } from '../router.constants';
import { LEVELS, type Level } from './levels';
import './RatingPicker.css';

type RatingPickerProps = { picked?: Level; onPick: () => void };

function Choices({ picked, onPick }: RatingPickerProps) {
  return (
    <ul>
      {LEVELS.map((level) => (
        <li key={level.path}>
          <Link
            to={level.path}
            aria-current={level === picked ? 'page' : undefined}
            onClick={onPick}
          >
            <span className="rating-piece">
              <img src={PIECES[level.piece].image} alt="" />
            </span>
            {level.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

// Asked once in the page. Whenever that is off screen, a small circle at the
// side takes over, and expands on hover, tap or Enter.
export function RatingPicker({ picked, onPick }: RatingPickerProps) {
  const inPage = useRef<HTMLElement>(null);
  const side = useRef<HTMLElement>(null);
  const [asking, setAsking] = useState(true);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const seen = new IntersectionObserver(([entry]) => {
      setAsking(entry.isIntersecting);
      if (entry.isIntersecting) setOpen(false);
    });
    if (inPage.current) seen.observe(inPage.current);
    return () => seen.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const close = (e: PointerEvent) => {
      if (!side.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('pointerdown', close);
    return () => document.removeEventListener('pointerdown', close);
  }, [open]);

  const clear = picked && <Link to={ROOT_ROUTE_PATH}>Clear</Link>;

  return (
    <>
      <nav ref={inPage} className="rating-ask" aria-label="Your rating">
        <h2>What&rsquo;s your rating?</h2>
        <p>On chess.com {clear}</p>
        <Choices picked={picked} onPick={onPick} />
      </nav>

      <nav
        ref={side}
        className="rating-side"
        aria-label="Change your rating"
        data-open={open}
        inert={asking}
        onPointerEnter={(e) => e.pointerType === 'mouse' && setOpen(true)}
        onPointerLeave={(e) => e.pointerType === 'mouse' && setOpen(false)}
        onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}
      >
        <button
          type="button"
          aria-expanded={open}
          aria-label={`Your rating: ${picked?.label ?? 'not picked'}`}
          onClick={() => setOpen(true)}
        >
          {picked ? <img src={PIECES[picked.piece].image} alt="" /> : '?'}
        </button>
        <div className="rating-side-panel" inert={!open}>
          <p>Your rating {clear}</p>
          <Choices
            picked={picked}
            onPick={() => {
              setOpen(false);
              onPick();
            }}
          />
        </div>
      </nav>
    </>
  );
}
