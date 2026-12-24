import { Link } from 'react-router-dom';
import knight from '../../../../shared/pieces/bN.svg';
import rook from '../../../../shared/pieces/bR.svg';
import {
  DAILY_TEST_LINES,
  DAILY_TEST_ROUTE_PATH,
} from '../../../repertoire/elements/HomeCards/shared/DailyTestCard/DailyTestCard.constants';
import '../../../repertoire/elements/HomeCards/shared/DailyTestCard/DailyTestCard.css';
import '../../../repertoire/elements/HomeCards/shared/HomeCard/HomeCard.css';
import { HomeCardFrame } from '../../../repertoire/elements/HomeCards/shared/HomeCardFrame/HomeCardFrame';
import type { OptionProps } from '../../shared/OptionProps';
import { TrainActions } from '../../shared/TrainActions/TrainActions';
import './OptionD.css';

// One panel, split by a slanted seam.
export function OptionD({ movesToday, linesDone, todayScore }: OptionProps) {
  const done = todayScore !== null;
  return (
    <div className="option-d">
      <HomeCardFrame
        tone="accent"
        heading="Train"
        watermark={<img src={knight} alt="" className="home-card-piece" />}
      >
        <p className="home-card-stat">{movesToday} moves trained today</p>
        <TrainActions />
      </HomeCardFrame>
      <HomeCardFrame
        tone="ink"
        heading="Daily test"
        watermark={<img src={rook} alt="" className="home-card-piece" />}
      >
        <p className="home-card-stat">
          {done
            ? `Done · ${todayScore}%`
            : `Line ${linesDone + 1} of ${DAILY_TEST_LINES}`}
        </p>
        {!done && (
          <progress
            className="daily-test-card-progress"
            value={linesDone}
            max={DAILY_TEST_LINES}
            aria-label="Lines done"
          />
        )}
        <div className="train-actions">
          <Link
            to={DAILY_TEST_ROUTE_PATH}
            className={done ? 'train-link' : 'home-card-action'}
          >
            {done ? 'View result' : 'Resume test'}
          </Link>
        </div>
      </HomeCardFrame>
    </div>
  );
}
