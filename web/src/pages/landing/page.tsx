import { useRef } from 'react';
import { Navigate } from 'react-router-dom';
import { useUser } from '../../shared/useUser/useUser';
import { REPERTOIRE_ROUTE_PATH } from '../repertoire/router.constants';
import { RatingPicker } from './RatingPicker';
import type { Level } from './levels';
import './page.css';

function Placeholder({ slot, level }: { slot: string; level?: Level }) {
  return (
    <>
      <h2>Placeholder</h2>
      <p>
        {slot}, {level ? `${level.label} version` : 'general version'}
      </p>
    </>
  );
}

// Prototype: each section's content is separate work.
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
      <section className="landing-top">
        <Placeholder slot="Top section" level={level} />
      </section>
      <RatingPicker picked={level} onPick={showWhy} />
      <section ref={why}>
        <Placeholder slot="Why should you use ___" level={level} />
      </section>
      <section>
        <Placeholder slot="Rest of the page" level={level} />
      </section>
    </div>
  );
}
