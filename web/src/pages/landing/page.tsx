import { useRef } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { useUser } from '../../shared/useUser/useUser';
import { SIGN_UP_ROUTE_PATH } from '../(auth)/sign-up/router.constants';
import { REPERTOIRE_ROUTE_PATH } from '../repertoire/router.constants';
import { MiniBoard } from './MiniBoard';
import { RatingPicker } from './RatingPicker';
import type { Level } from './levels';
import './page.css';

// The curved top edge of a band, in the band's own colour.
function Curve({ flip }: { flip?: boolean }) {
  return (
    <svg
      className="landing-curve"
      data-flip={flip}
      viewBox="0 0 1440 120"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path d="M0 70C240 10 470 0 740 48S1220 118 1440 40V121H0Z" />
    </svg>
  );
}

// Prototype: the words, boards and drawings are stand-ins for the sections.
export function Landing({ level }: { level?: Level }) {
  const user = useUser();
  const why = useRef<HTMLElement>(null);
  if (user === undefined) return null;
  if (user) return <Navigate to={REPERTOIRE_ROUTE_PATH} replace />;

  const showWhy = () => {
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    why.current?.scrollIntoView({ behavior: still ? 'auto' : 'smooth' });
  };

  return (
    <div className="landing" data-level={level?.piece}>
      <section className="landing-top">
        <div className="landing-inner landing-split">
          <div>
            <h1>Train your chess in a way you&rsquo;ll remember</h1>
            <Link to={SIGN_UP_ROUTE_PATH} className="landing-get-started">
              Get Started
            </Link>
          </div>
          <div className="landing-art">
            <MiniBoard moves="e4 e5 Nf3 Nc6 Bc4 Bc5" />
          </div>
        </div>
        <RatingPicker picked={level} onPick={showWhy} />
      </section>

      <section ref={why} className="landing-why">
        <Curve />
        <div key={level?.path} className="landing-inner landing-swap">
          <h2>
            Why should you use ___
            {level && ` at ${level.label.toLowerCase()}`}?
          </h2>
          <p>{level?.why ?? 'Know what to play, whatever they play.'}</p>
        </div>
      </section>

      <section className="landing-rest">
        <Curve flip />
        <div className="landing-inner landing-split">
          <div>
            <h2>Build your move tree</h2>
            <p>Stand-in words for this part.</p>
          </div>
          <svg
            className="landing-tree"
            viewBox="0 0 400 240"
            aria-hidden="true"
          >
            <path d="M40 120H140M140 120C190 120 180 50 240 50H350M140 120C190 120 180 190 240 190H350M240 190C290 190 290 130 350 130" />
            {[
              [40, 120],
              [140, 120],
              [240, 50],
              [350, 50],
              [240, 190],
              [350, 190],
              [350, 130],
            ].map(([x, y]) => (
              <circle key={`${x} ${y}`} cx={x} cy={y} r="15" />
            ))}
          </svg>
        </div>
      </section>

      <section className="landing-train">
        <Curve />
        <div className="landing-inner landing-split landing-split-swapped">
          <div>
            <h2>Train it</h2>
            <p>Stand-in words for this part.</p>
          </div>
          <div className="landing-art">
            <MiniBoard moves="e4 c6 d4 d5 e5 Bf5" />
          </div>
        </div>
      </section>

      <section className="landing-daily">
        <Curve flip />
        <div className="landing-inner">
          <h2>Daily test</h2>
          <p>Stand-in words for this part.</p>
          <div className="landing-days" aria-hidden="true">
            {[1, 1, 1, 1, 1, 0, 0].map((done, i) => (
              <span key={i} data-done={done === 1} />
            ))}
          </div>
        </div>
      </section>

      <section className="landing-end">
        <Curve />
        <div className="landing-inner">
          <h2>Ready to start?</h2>
          <Link to={SIGN_UP_ROUTE_PATH} className="landing-get-started">
            Get Started
          </Link>
        </div>
      </section>
    </div>
  );
}
