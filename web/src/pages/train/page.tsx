import { useSearchParams } from 'react-router-dom';
import '../repertoire/elements/HomeCards/shared/HomeCard/HomeCard.css';
import { DailyTestPanel } from './elements/DailyTestPanel/DailyTestPanel';
import { TrainPanel } from './elements/TrainPanel/TrainPanel';
import { BarChart } from './shared/BarChart/BarChart';
import {
  STUB_LINES_DONE,
  STUB_MOVES,
  STUB_SCORES,
  STUB_STREAK,
  STUB_TODAY_SCORE,
} from './shared/stubProgress.constants';
import './page.css';

// Prototype only: `?daily=done` shows today's test finished.
export function Train() {
  const done = useSearchParams()[0].get('daily') === 'done';
  const todayScore = done ? STUB_TODAY_SCORE : null;
  return (
    <div className="train-page">
      <h1 className="train-page-heading">Training</h1>
      <DailyTestPanel linesDone={STUB_LINES_DONE} todayScore={todayScore} />
      <TrainPanel movesToday={STUB_MOVES.at(-1) ?? 0} streak={STUB_STREAK} />
      <div className="train-charts">
        <BarChart
          tone="accent"
          title="Moves trained"
          values={STUB_MOVES}
          ticks={[0, 25, 50, 75]}
          unit=""
        />
        <BarChart
          tone="ink"
          title="Daily test score"
          values={[...STUB_SCORES.slice(0, -1), todayScore]}
          ticks={[0, 25, 50, 75, 100]}
          unit="%"
        />
      </div>
    </div>
  );
}
