import { BarChart } from './elements/BarChart/BarChart';
import { DailyTestPanel } from './elements/DailyTestPanel/DailyTestPanel';
import {
  STUB_DAILY_TEST,
  STUB_MOVES,
  STUB_SCORES,
} from './elements/stubProgress/stubProgress.constants';
import { TrainCardOptions } from './elements/TrainCardOptions/TrainCardOptions';
import { TrainingStats } from './elements/TrainingStats/TrainingStats';
import './page.css';

export function Training() {
  return (
    <div className="training">
      <h1 className="training-heading">Training</h1>
      <DailyTestPanel test={STUB_DAILY_TEST} />
      <TrainCardOptions />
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
      <TrainingStats moves={STUB_MOVES} scores={STUB_SCORES} />
    </div>
  );
}
