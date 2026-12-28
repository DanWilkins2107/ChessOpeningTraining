import { Link } from 'react-router-dom';
import { SIGN_UP_ROUTE_PATH } from '../../../(auth)/sign-up/router.constants';
import { CardPile } from './elements/CardPile/CardPile';
import './TopSection.css';

export function TopSection() {
  return (
    <section className="top-section">
      <div className="top-section-pitch">
        <h1 className="top-section-tagline">
          Train your chess in a way you&rsquo;ll remember
        </h1>
        <p className="top-section-sentence">
          Use our innovative training techniques that go beyond your regular
          move trainer.
        </p>
        <Link to={SIGN_UP_ROUTE_PATH} className="top-section-start">
          Get Started
        </Link>
      </div>
      <CardPile />
    </section>
  );
}
