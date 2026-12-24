import { Link } from 'react-router-dom';
import {
  DAILY_TEST_CARD_HEADING,
  DAILY_TEST_LINES,
  DAILY_TEST_ROUTE_PATH,
} from '../../../repertoire/elements/HomeCards/shared/DailyTestCard/DailyTestCard.constants';
import { HomeCardFrame } from '../../../repertoire/elements/HomeCards/shared/HomeCardFrame/HomeCardFrame';
import { TRAIN_CARD_HEADING } from '../../../repertoire/elements/HomeCards/shared/TrainCard/TrainCard.constants';
import knight from '../../../../shared/pieces/bN.svg';
import rook from '../../../../shared/pieces/bR.svg';
import {
  TRAIN_CHOOSE_ROUTE_PATH,
  TRAIN_SESSION_ROUTE_PATH,
} from '../../router.constants';
import type { OptionProps } from '../../shared/OptionProps';
import { WeekChart } from './WeekChart';
import '../../../repertoire/page.css';
import '../../../repertoire/shared/RepertoireHeader/RepertoireHeader.css';
import '../../../repertoire/elements/HomeCards/shared/HomeCard/HomeCard.css';
import '../../../repertoire/elements/HomeCards/shared/DailyTestCard/DailyTestCard.css';
import './OptionB.css';

export function OptionB({ moves, scores, linesDone, todayScore }: OptionProps) {
  const done = todayScore !== null;
  return (
    <div className="repertoire-page">
      <h1 className="repertoire-page-heading">Training</h1>
      <div className="repertoire-cards">
        <HomeCardFrame
          tone="accent"
          heading={TRAIN_CARD_HEADING}
          watermark={<img src={knight} alt="" className="home-card-piece" />}
        >
          <p className="home-card-stat">{moves.at(-1)} moves trained today</p>
          <div className="option-b-actions">
            <Link to={TRAIN_SESSION_ROUTE_PATH} className="home-card-action">
              Train everything
            </Link>
            <Link to={TRAIN_CHOOSE_ROUTE_PATH} className="option-b-choose">
              Choose what to train
            </Link>
          </div>
        </HomeCardFrame>
        <HomeCardFrame
          tone="ink"
          heading={DAILY_TEST_CARD_HEADING}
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
          <div className="option-b-actions">
            <Link to={DAILY_TEST_ROUTE_PATH} className="home-card-action">
              {done ? 'View result' : 'Resume test'}
            </Link>
          </div>
        </HomeCardFrame>
      </div>
      <section className="repertoire">
        <h2 className="repertoire-header-title">Last 7 days</h2>
        <div className="repertoire-cards">
          <WeekChart
            tone="accent"
            heading="Moves trained"
            values={moves}
            max={Math.max(...moves, 1)}
          />
          <WeekChart
            tone="ink"
            heading="Test scores"
            values={scores}
            max={100}
            unit="%"
          />
        </div>
      </section>
    </div>
  );
}
