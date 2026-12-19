import { Link } from 'react-router-dom';
import { DAILY_TEST_ROUTE_PATH } from './DailyTestCard.constants';
import './DailyTestCard.css';

export type DailyTestCardProps =
  { status: 'not-started' | 'in-progress' } | { status: 'done'; score: number };

const STATUS_TEXT = {
  'not-started': 'Not started',
  'in-progress': 'In progress',
  done: 'Done',
};

const ACTION_TEXT = {
  'not-started': 'Start test',
  'in-progress': 'Resume test',
  done: 'View result',
};

export function DailyTestCard(props: DailyTestCardProps) {
  return (
    <section className="daily-test-card">
      <h2 className="daily-test-card-heading">Daily test</h2>
      <p className="daily-test-card-status">
        {STATUS_TEXT[props.status]}
        {props.status === 'done' && ` · ${props.score}%`}
      </p>
      <Link to={DAILY_TEST_ROUTE_PATH} className="daily-test-card-action">
        {ACTION_TEXT[props.status]}
      </Link>
    </section>
  );
}
