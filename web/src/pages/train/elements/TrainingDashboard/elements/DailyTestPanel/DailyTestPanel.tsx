import { Link } from 'react-router-dom';
import { DailyTestCard } from '../../../../../../shared/DailyTestCard/DailyTestCard';
import { DAILY_TEST_CARD_HEADING } from '../../../../../../shared/DailyTestCard/DailyTestCard.constants';
import type { DailyTestState } from '../../../../../../shared/DailyTestState/DailyTestState';
import { DAILY_TEST_ROUTE_PATH } from '../../../../../daily-test/router.constants';
import './DailyTestPanel.css';

type DailyTestPanelProps = {
  // null: still loading.
  test: DailyTestState | null;
};

export function DailyTestPanel({ test }: DailyTestPanelProps) {
  if (test?.status !== 'done')
    return (
      <div className="daily-test-waiting">
        <DailyTestCard test={test} />
      </div>
    );
  return (
    <section className="daily-test-done" aria-labelledby="daily-test-heading">
      <h2 id="daily-test-heading">{DAILY_TEST_CARD_HEADING}</h2>
      <p>Score: {test.score}%</p>
      <Link to={DAILY_TEST_ROUTE_PATH}>View result</Link>
    </section>
  );
}
