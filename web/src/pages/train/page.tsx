import { useSearchParams } from 'react-router-dom';
import { DAILY_TEST_LINES } from '../repertoire/elements/HomeCards/shared/DailyTestCard/DailyTestCard.constants';
import { OptionA } from './options/OptionA/OptionA';
import { OptionB } from './options/OptionB/OptionB';
import { OptionC } from './options/OptionC/OptionC';
import {
  STUB_LINES_DONE,
  STUB_MOVES,
  STUB_SCORES,
  STUB_TODAY_SCORE,
} from './shared/stubProgress.constants';

const OPTIONS = { a: OptionA, b: OptionB, c: OptionC };

// Prototype only: `?option=a|b|c` picks the design and `?daily=done` shows
// today's test finished.
export function Train() {
  const params = useSearchParams()[0];
  const done = params.get('daily') === 'done';
  const Option =
    OPTIONS[(params.get('option') ?? 'a') as keyof typeof OPTIONS] ?? OptionA;
  const todayScore = done ? STUB_TODAY_SCORE : null;
  return (
    <Option
      moves={STUB_MOVES}
      scores={[...STUB_SCORES.slice(0, -1), todayScore]}
      linesDone={done ? DAILY_TEST_LINES : STUB_LINES_DONE}
      todayScore={todayScore}
    />
  );
}
