import { HomeCard } from '../../shared/HomeCard/HomeCard';
import { TRAIN_CHOOSE_ROUTE_PATH } from '../train-choose/router.constants';
import { TRAIN_SESSION_ROUTE_PATH } from '../train-session/router.constants';
import { BarChart } from './elements/BarChart/BarChart';
import { DailyTestPanel } from './elements/DailyTestPanel/DailyTestPanel';
import {
  STUB_ACCURACY,
  STUB_DAILY_TEST,
  STUB_MOVES,
  STUB_SCORES,
  STUB_STREAK_DAYS,
} from './elements/stubProgress/stubProgress.constants';
import { TrainingStats } from './elements/TrainingStats/TrainingStats';
import './page.css';

export function Training() {
  return (
    <div className="training">
      <h1 className="training-heading">Training</h1>
      <DailyTestPanel test={STUB_DAILY_TEST} />
      <HomeCard
        tone="accent"
        piece="knight"
        heading="Train"
        stats={[`${STUB_MOVES[STUB_MOVES.length - 1]} moves trained today`]}
        action={{ to: TRAIN_CHOOSE_ROUTE_PATH, label: 'Choose what to train' }}
        secondaryAction={{
          to: TRAIN_SESSION_ROUTE_PATH,
          label: 'Train everything',
        }}
      />
      <div className="training-charts">
        <BarChart tone="accent" title="Moves trained" values={STUB_MOVES} />
        <BarChart
          tone="ink"
          title="Daily test score"
          values={STUB_SCORES}
          max={100}
          unit="%"
        />
      </div>
      <TrainingStats
        moves={STUB_MOVES}
        accuracy={STUB_ACCURACY}
        streakDays={STUB_STREAK_DAYS}
        scores={STUB_SCORES}
      />
    </div>
  );
}
