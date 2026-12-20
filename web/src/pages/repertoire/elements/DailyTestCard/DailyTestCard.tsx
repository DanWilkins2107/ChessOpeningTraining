import { HomeCard } from '../../../../shared/HomeCard/HomeCard';
import rook from '../../../../shared/pieces/bR.svg';
import {
  DAILY_TEST_LINES,
  DAILY_TEST_ROUTE_PATH,
} from './DailyTestCard.constants';
import './DailyTestCard.css';

export type DailyTestCardProps =
  | { status: 'not-started' }
  | { status: 'in-progress'; linesDone: number }
  | { status: 'done'; score: number };

const ACTION_TEXT = {
  'not-started': 'Start test',
  'in-progress': 'Resume test',
  done: 'View result',
};

function statusText(props: DailyTestCardProps) {
  if (props.status === 'not-started') return 'Not started';
  if (props.status === 'in-progress')
    return `${props.linesDone} of ${DAILY_TEST_LINES} done`;
  return `Done · ${props.score}%`;
}

export function DailyTestCard(props: DailyTestCardProps) {
  return (
    <HomeCard
      tone="ink"
      piece={rook}
      heading="Daily test"
      stats={[statusText(props)]}
      action={{ to: DAILY_TEST_ROUTE_PATH, label: ACTION_TEXT[props.status] }}
    >
      {props.status === 'in-progress' && (
        <progress
          className="daily-test-card-progress"
          value={props.linesDone}
          max={DAILY_TEST_LINES}
          aria-label="Lines done"
        />
      )}
    </HomeCard>
  );
}
