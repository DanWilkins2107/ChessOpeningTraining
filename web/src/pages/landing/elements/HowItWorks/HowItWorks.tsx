import { Link } from 'react-router-dom';
import { SIGN_UP_ROUTE_PATH } from '../../../(auth)/sign-up/router.constants';
import { DailyRun } from './DailyRun';
import { GrowingTree } from './GrowingTree';
import { TrainSection } from './TrainSection';
import './HowItWorks.css';

export function HowItWorks() {
  return (
    <div className="how">
      <section className="how-row">
        <div className="how-text">
          <h2>Build your move tree</h2>
          <p>
            Add the moves you want to play, and your answer to each reply. It
            branches as you go.
          </p>
        </div>
        <GrowingTree />
      </section>

      <TrainSection />

      <section className="how-daily">
        <h2>Take a short test every day</h2>
        <p>Ten lines from your own trees, to see what’s stuck.</p>
        <DailyRun />
      </section>

      <section className="how-end">
        <h2>Start with one opening</h2>
        <Link to={SIGN_UP_ROUTE_PATH} className="how-cta">
          Get Started
        </Link>
      </section>
    </div>
  );
}
