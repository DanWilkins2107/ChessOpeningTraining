import { useSearchParams } from 'react-router-dom';
import { DAILY_TEST_LINES } from '../repertoire/elements/HomeCards/shared/DailyTestCard/DailyTestCard.constants';
import { OptionD } from './options/OptionD/OptionD';
import { OptionE } from './options/OptionE/OptionE';
import {
  STUB_LINES_DONE,
  STUB_MOVES,
  STUB_SCORES,
  STUB_STREAK,
  STUB_TODAY_SCORE,
} from './shared/stubProgress.constants';
import { Week } from './shared/Week/Week';
import './page.css';

// Prototype only: `?option=d|e` picks the top section and `?daily=done` shows
// today's test finished.
export function Train() {
  const params = useSearchParams()[0];
  const done = params.get('daily') === 'done';
  const Top = params.get('option') === 'e' ? OptionE : OptionD;
  const todayScore = done ? STUB_TODAY_SCORE : null;
  return (
    <div className="train-page">
      <h1 className="train-page-heading">Training</h1>
      <Top
        movesToday={STUB_MOVES.at(-1) ?? 0}
        linesDone={done ? DAILY_TEST_LINES : STUB_LINES_DONE}
        todayScore={todayScore}
      />
      <Week
        moves={STUB_MOVES}
        scores={[...STUB_SCORES.slice(0, -1), todayScore]}
        streak={STUB_STREAK}
      />
    </div>
  );
}
