import { Link } from 'react-router-dom';
import { DailyTestCard } from '../../../../shared/DailyTestCard/DailyTestCard';
import type { DailyTestState } from '../../../../shared/DailyTestState/DailyTestState';
import { DAILY_TEST_ROUTE_PATH } from '../../../daily-test/router.constants';
import './DailyTestPanel.css';

// Large while today's test is waiting, one slim row once it's done.
export function DailyTestPanel({ test }: { test: DailyTestState }) {
  if (test.status !== 'done')
    return (
      <div className="daily-test-waiting">
        <DailyTestCard test={test} />
      </div>
    );
  return (
    <section className="daily-test-done" aria-labelledby="daily-test-heading">
      <h2 id="daily-test-heading">Daily test</h2>
      <p>Done · {test.score}%</p>
      <Link to={DAILY_TEST_ROUTE_PATH}>View result</Link>
    </section>
  );
}
