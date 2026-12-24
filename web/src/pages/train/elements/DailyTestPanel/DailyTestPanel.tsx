import { Link } from 'react-router-dom';
import rook from '../../../../shared/pieces/bR.svg';
import {
  DAILY_TEST_LINES,
  DAILY_TEST_ROUTE_PATH,
} from '../../../repertoire/elements/HomeCards/shared/DailyTestCard/DailyTestCard.constants';
import '../../../repertoire/elements/HomeCards/shared/DailyTestCard/DailyTestCard.css';
import { HomeCardFrame } from '../../../repertoire/elements/HomeCards/shared/HomeCardFrame/HomeCardFrame';
import './DailyTestPanel.css';

type DailyTestPanelProps = {
  linesDone: number;
  // Today's score, once the test is done.
  todayScore: number | null;
};

// Large while today's test is waiting, one slim row once it's done.
export function DailyTestPanel({ linesDone, todayScore }: DailyTestPanelProps) {
  if (todayScore !== null) {
    return (
      <div className="daily-panel-done">
        <HomeCardFrame tone="ink" heading="Daily test">
          <p className="home-card-stat">Done · {todayScore}%</p>
          <Link to={DAILY_TEST_ROUTE_PATH} className="train-link">
            View result
          </Link>
        </HomeCardFrame>
      </div>
    );
  }
  return (
    <div className="daily-panel-todo">
      <HomeCardFrame
        tone="ink"
        heading="Daily test"
        watermark={<img src={rook} alt="" className="home-card-piece" />}
      >
        <p className="home-card-stat">
          Line {linesDone + 1} of {DAILY_TEST_LINES}
        </p>
        <progress
          className="daily-test-card-progress"
          value={linesDone}
          max={DAILY_TEST_LINES}
          aria-label="Lines done"
        />
        <Link to={DAILY_TEST_ROUTE_PATH} className="home-card-action">
          Resume test
        </Link>
      </HomeCardFrame>
    </div>
  );
}
