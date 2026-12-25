import { Link, useSearchParams } from 'react-router-dom';
import { HomeCard } from '../../../../shared/HomeCard/HomeCard';
import { HomeCardFrame } from '../../../../shared/HomeCardFrame/HomeCardFrame';
import knight from '../../../../shared/pieces/bN.svg';
import { TRAIN_SESSION_ROUTE_PATH } from '../../../train-choose/page.constants';
import { TRAIN_CHOOSE_ROUTE_PATH } from '../../../train-choose/router.constants';
import { STUB_MOVES } from '../stubProgress/stubProgress.constants';
import './TrainCardOptions.css';

const STAT = `${STUB_MOVES[STUB_MOVES.length - 1]} moves trained today`;

// Prototype only: ?option=b shows the second layout.
export function TrainCardOptions() {
  const [params] = useSearchParams();
  if (params.get('option') !== 'b')
    return (
      <HomeCard
        tone="accent"
        piece={knight}
        heading="Train"
        stats={[STAT]}
        action={{ to: TRAIN_CHOOSE_ROUTE_PATH, label: 'Choose what to train' }}
        secondaryAction={{
          to: TRAIN_SESSION_ROUTE_PATH,
          label: 'Train everything',
        }}
      />
    );
  return (
    <HomeCardFrame
      tone="accent"
      heading="Train"
      watermark={<img src={knight} alt="" className="home-card-piece" />}
    >
      <p className="home-card-stat">{STAT}</p>
      <div className="home-card-actions">
        <Link to={TRAIN_CHOOSE_ROUTE_PATH} className="home-card-action">
          Choose what to train
        </Link>
      </div>
      <Link to={TRAIN_SESSION_ROUTE_PATH} className="train-quick-start">
        <span>
          <strong>Train everything</strong>
          <span className="train-quick-start-note">
            Skip choosing and train your whole repertoire
          </span>
        </span>
        <span aria-hidden="true" className="train-quick-start-arrow">
          →
        </span>
      </Link>
    </HomeCardFrame>
  );
}
