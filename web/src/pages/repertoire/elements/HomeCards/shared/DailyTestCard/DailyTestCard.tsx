import { HomeCard } from '../HomeCard/HomeCard';
import rook from '../../../../../../shared/pieces/bR.svg';
import {
  DAILY_TEST_CARD_HEADING,
  DAILY_TEST_LINES,
} from './DailyTestCard.constants';
import { DAILY_TEST_ROUTE_PATH } from '../../../../../daily-test/router.constants';
import './DailyTestCard.css';

export type DailyTestState =
  | { status: 'not-started' }
  | { status: 'in-progress'; linesDone: number }
  | { status: 'done'; score: number };

const ACTION_TEXT = {
  'not-started': 'Start test',
  'in-progress': 'Resume test',
  done: 'View result',
};

function statusText(test: DailyTestState) {
  if (test.status === 'not-started') return 'Not started';
  if (test.status === 'in-progress')
    return `${test.linesDone} of ${DAILY_TEST_LINES} done`;
  return `Done · ${test.score}%`;
}

export function DailyTestCard({ test }: { test: DailyTestState }) {
  return (
    <HomeCard
      tone="ink"
      piece={rook}
      heading={DAILY_TEST_CARD_HEADING}
      stats={[statusText(test)]}
      action={{ to: DAILY_TEST_ROUTE_PATH, label: ACTION_TEXT[test.status] }}
    >
      {test.status === 'in-progress' && (
        <progress
          className="daily-test-card-progress"
          value={test.linesDone}
          max={DAILY_TEST_LINES}
          aria-label="Lines done"
        />
      )}
    </HomeCard>
  );
}
