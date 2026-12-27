import { useSyncExternalStore } from 'react';
import { Link } from 'react-router-dom';
import { SIGN_UP_ROUTE_PATH } from '../../../(auth)/sign-up/router.constants';
import { TrainingDevice } from './elements/TrainingDevice/TrainingDevice';
import './TopSection.css';

const SMALL = matchMedia('(width <= 760px)');
const watchSmall = (onChange: () => void) => {
  SMALL.addEventListener('change', onChange);
  return () => SMALL.removeEventListener('change', onChange);
};

export function TopSection() {
  const small = useSyncExternalStore(watchSmall, () => SMALL.matches);
  // Prototype only: ?device=phone shows the phone on desktop too.
  const phone = small || location.search.includes('device=phone');
  const kind = phone ? 'phone' : 'laptop';

  return (
    <section className="top-section">
      <div className="top-section-pitch">
        <h1>Train your chess in a way you&rsquo;ll remember</h1>
        <p>Build your own openings, and get a short test on them every day.</p>
        <Link to={SIGN_UP_ROUTE_PATH} className="top-section-start">
          Get Started
        </Link>
      </div>
      <TrainingDevice kind={kind} />
    </section>
  );
}
