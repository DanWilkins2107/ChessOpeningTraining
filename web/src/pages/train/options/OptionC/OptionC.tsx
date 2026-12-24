import { Link } from 'react-router-dom';
import knight from '../../../../shared/pieces/bN.svg';
import rook from '../../../../shared/pieces/bR.svg';
import {
  DAILY_TEST_LINES,
  DAILY_TEST_ROUTE_PATH,
} from '../../../repertoire/elements/HomeCards/shared/DailyTestCard/DailyTestCard.constants';
import '../../../repertoire/elements/HomeCards/shared/DailyTestCard/DailyTestCard.css';
import { HomeCard } from '../../../repertoire/elements/HomeCards/shared/HomeCard/HomeCard';
import { HomeCardFrame } from '../../../repertoire/elements/HomeCards/shared/HomeCardFrame/HomeCardFrame';
import {
  TRAIN_CHOOSE_ROUTE_PATH,
  TRAIN_SESSION_ROUTE_PATH,
} from '../../router.constants';
import type { OptionProps } from '../../shared/OptionProps';
import { WeekChart } from './WeekChart';
import './OptionC.css';

export function OptionC({ moves, scores, linesDone, todayScore }: OptionProps) {
  const done = todayScore !== null;
  return (
    <div className="option-c">
      <h1 className="option-c-heading">Training</h1>
      <WeekChart moves={moves} scores={scores} />
      <div className="option-c-cards">
        <HomeCardFrame
          tone="accent"
          heading="Train"
          watermark={<img src={knight} alt="" className="home-card-piece" />}
        >
          <p className="home-card-stat">{moves.at(-1)} moves trained today</p>
          <div className="option-c-actions">
            <Link to={TRAIN_SESSION_ROUTE_PATH} className="home-card-action">
              Train everything
            </Link>
            <Link to={TRAIN_CHOOSE_ROUTE_PATH} className="option-c-choose">
              Choose what to train
            </Link>
          </div>
        </HomeCardFrame>
        <HomeCard
          tone="ink"
          piece={rook}
          heading="Daily test"
          stats={[
            done
              ? `Done · ${todayScore}%`
              : `Line ${linesDone + 1} of ${DAILY_TEST_LINES}`,
          ]}
          action={{
            to: DAILY_TEST_ROUTE_PATH,
            label: done ? 'View result' : 'Resume test',
          }}
        >
          {!done && (
            <progress
              className="daily-test-card-progress"
              value={linesDone}
              max={DAILY_TEST_LINES}
              aria-label="Lines done"
            />
          )}
        </HomeCard>
      </div>
    </div>
  );
}
