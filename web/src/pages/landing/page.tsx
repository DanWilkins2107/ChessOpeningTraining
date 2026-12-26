import { useRef } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { useUser } from '../../shared/useUser/useUser';
import { SIGN_UP_ROUTE_PATH } from '../(auth)/sign-up/router.constants';
import { REPERTOIRE_ROUTE_PATH } from '../repertoire/router.constants';
import { RatingPicker } from './RatingPicker';
import type { Level } from './levels';
import './page.css';

// Prototype: the dashed boxes are stand-ins for the three sections.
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
    <div className="landing">
      <section className="landing-slot landing-slot-top">
        <div>
          <span className="landing-slot-tag">Slot 1: top section</span>
          <h1>Train your chess in a way you&rsquo;ll remember</h1>
          <Link to={SIGN_UP_ROUTE_PATH} className="landing-get-started">
            Get Started
          </Link>
        </div>
        <div className="landing-slot-board">Moving board</div>
      </section>

      <RatingPicker picked={level} onPick={showWhy} />

      <section ref={why} className="landing-slot landing-slot-why">
        <span className="landing-slot-tag">
          Slot 2: changes with rating ({level?.label ?? 'general version'})
        </span>
        <div key={level?.path} className="landing-swap">
          <h2>
            Why should you use ___
            {level && ` at ${level.label.toLowerCase()}`}?
          </h2>
          <p>{level?.why ?? 'Know what to play, whatever they play.'}</p>
        </div>
      </section>

      <section className="landing-slot landing-slot-rest">
        <span className="landing-slot-tag">Slot 3: the rest</span>
        <div>Build your move tree</div>
        <div>Train it</div>
        <div>Daily test</div>
        <div>Get Started</div>
      </section>
    </div>
  );
}
