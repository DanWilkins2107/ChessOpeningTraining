import { Link } from 'react-router-dom';
import { SIGN_UP_ROUTE_PATH } from '../../../(auth)/sign-up/router.constants';
import { OpeningsBoard } from './elements/OpeningsBoard/OpeningsBoard';
import './TopSection.css';

export function TopSection() {
  return (
    <section className="top-section">
      <div className="top-section-pitch">
        <h1>Train your chess in a way you&rsquo;ll remember</h1>
        <p>
          Choose the openings you want to play, then practise them from memory
          until they stick.
        </p>
        <Link to={SIGN_UP_ROUTE_PATH} className="top-section-start">
          Get Started
        </Link>
      </div>
      <OpeningsBoard />
    </section>
  );
}
