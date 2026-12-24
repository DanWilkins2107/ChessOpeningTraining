import { Link } from 'react-router-dom';
import knight from '../../../../shared/pieces/bN.svg';
import rook from '../../../../shared/pieces/bR.svg';
import '../../../repertoire/page.css';
import {
  DAILY_TEST_CARD_HEADING,
  DAILY_TEST_LINES,
  DAILY_TEST_ROUTE_PATH,
} from '../../../repertoire/elements/HomeCards/shared/DailyTestCard/DailyTestCard.constants';
import '../../../repertoire/elements/HomeCards/shared/DailyTestCard/DailyTestCard.css';
import '../../../repertoire/elements/HomeCards/shared/HomeCard/HomeCard.css';
import { HomeCardFrame } from '../../../repertoire/elements/HomeCards/shared/HomeCardFrame/HomeCardFrame';
import { TRAIN_CARD_HEADING } from '../../../repertoire/elements/HomeCards/shared/TrainCard/TrainCard.constants';
import {
  TRAIN_CHOOSE_ROUTE_PATH,
  TRAIN_SESSION_ROUTE_PATH,
} from '../../router.constants';
import type { OptionProps } from '../../shared/OptionProps';
import { WeekBars } from './WeekBars';
import './OptionA.css';

export function OptionA({ moves, scores, linesDone, todayScore }: OptionProps) {
  return (
    <>
      <h1 className="repertoire-page-heading">Training</h1>
      <div className="repertoire-cards">
        <HomeCardFrame
          tone="accent"
          heading={TRAIN_CARD_HEADING}
          watermark={<img src={knight} alt="" className="home-card-piece" />}
        >
          <p className="home-card-stat">{moves.at(-1)} moves trained today</p>
          <div className="option-a-actions">
            <Link to={TRAIN_SESSION_ROUTE_PATH} className="home-card-action">
              Train everything
            </Link>
            <Link to={TRAIN_CHOOSE_ROUTE_PATH} className="option-a-choose">
              Choose what to train
            </Link>
          </div>
          <WeekBars
            label="Moves trained, last 7 days"
            values={moves}
            max={Math.max(...moves, 1)}
          />
        </HomeCardFrame>
        <HomeCardFrame
          tone="ink"
          heading={DAILY_TEST_CARD_HEADING}
          watermark={<img src={rook} alt="" className="home-card-piece" />}
        >
          {todayScore === null ? (
            <div className="home-card-stat option-a-step">
              Line {linesDone + 1} of {DAILY_TEST_LINES}
              <progress
                className="daily-test-card-progress"
                value={linesDone}
                max={DAILY_TEST_LINES}
                aria-label="Lines done"
              />
            </div>
          ) : (
            <p className="home-card-stat">Done · {todayScore}%</p>
          )}
          <div className="option-a-actions">
            <Link to={DAILY_TEST_ROUTE_PATH} className="home-card-action">
              {todayScore === null ? 'Resume test' : 'View result'}
            </Link>
          </div>
          <WeekBars
            label="Test scores, last 7 days"
            values={scores}
            max={100}
            unit="%"
          />
        </HomeCardFrame>
      </div>
    </>
  );
}
