import { Link } from 'react-router-dom';
import { SIGN_UP_ROUTE_PATH } from '../../../(auth)/sign-up/router.constants';
import { MemoryBoard, MemoryDeck } from './elements/MemoryDemo/MemoryDemo';
import { TrainingDevice } from './elements/TrainingDevice/TrainingDevice';
import './TopSection.css';

// Prototype only: ?option=deck|board|tilted|phone picks what moves.
const OPTIONS = ['deck', 'board', 'tilted', 'phone'];

export function TopSection() {
  const asked = new URLSearchParams(location.search).get('option') ?? '';
  const option = OPTIONS.includes(asked) ? asked : 'deck';

  return (
    <section className="top-section">
      <div className="top-section-pitch">
        <h1>Train your chess in a way you&rsquo;ll remember</h1>
        <p>
          Innovative training that goes beyond your regular move trainer: the
          moves you miss keep coming back until they stick.
        </p>
        <Link to={SIGN_UP_ROUTE_PATH} className="top-section-start">
          Get Started
        </Link>
      </div>
      {option === 'phone' && <TrainingDevice kind="phone" />}
      {option === 'deck' && <MemoryDeck />}
      {(option === 'board' || option === 'tilted') && (
        <MemoryBoard tilted={option === 'tilted'} />
      )}
    </section>
  );
}
