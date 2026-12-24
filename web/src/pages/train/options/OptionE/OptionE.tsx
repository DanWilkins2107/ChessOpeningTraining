import { Link } from 'react-router-dom';
import knight from '../../../../shared/pieces/bN.svg';
import {
  DAILY_TEST_LINES,
  DAILY_TEST_ROUTE_PATH,
} from '../../../repertoire/elements/HomeCards/shared/DailyTestCard/DailyTestCard.constants';
import '../../../repertoire/elements/HomeCards/shared/HomeCard/HomeCard.css';
import { HomeCardFrame } from '../../../repertoire/elements/HomeCards/shared/HomeCardFrame/HomeCardFrame';
import type { OptionProps } from '../../shared/OptionProps';
import { TrainActions } from '../../shared/TrainActions/TrainActions';
import './OptionE.css';

// One coloured panel for training; the daily test sits unboxed beside it.
export function OptionE({ movesToday, linesDone, todayScore }: OptionProps) {
  const done = todayScore !== null;
  return (
    <div className="option-e">
      <HomeCardFrame
        tone="accent"
        heading="Train"
        watermark={<img src={knight} alt="" className="home-card-piece" />}
      >
        <p className="home-card-stat">{movesToday} moves trained today</p>
        <TrainActions />
      </HomeCardFrame>
      <section className="option-e-test" aria-labelledby="option-e-test">
        <h2 id="option-e-test" className="option-e-test-heading">
          Daily test
        </h2>
        <p className="option-e-test-stat">
          {done
            ? `Done · ${todayScore}%`
            : `Line ${linesDone + 1} of ${DAILY_TEST_LINES}`}
        </p>
        <div className="option-e-steps" aria-hidden="true">
          {Array.from({ length: DAILY_TEST_LINES }, (_, i) => (
            <span
              key={i}
              className={`option-e-step${i < linesDone ? ' option-e-step-done' : ''}`}
            />
          ))}
        </div>
        <div className="train-actions">
          <Link
            to={DAILY_TEST_ROUTE_PATH}
            className={done ? 'train-link' : 'option-e-resume'}
          >
            {done ? 'View result' : 'Resume test'}
          </Link>
        </div>
      </section>
    </div>
  );
}
