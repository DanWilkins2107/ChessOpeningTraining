import type { DailyTestState } from '../../../../../../../../shared/DailyTestState/DailyTestState';
import { HomeCard } from '../../../../../../../../shared/HomeCard/HomeCard';
import { DAILY_TEST_LINES } from '../../../../../../../../shared/dailyTestLines/dailyTestLines.constants';
import {
  ACTION_TEXT,
  DAILY_TEST_CARD_HEADING,
} from './DailyTestCard.constants';
import { DAILY_TEST_ROUTE_PATH } from '../../../../../../../daily-test/router.constants';
import { statusText } from './elements/statusText/statusText';
import './DailyTestCard.css';

type DailyTestCardProps = {
  // null: still loading.
  test: DailyTestState | null;
};

export function DailyTestCard({ test }: DailyTestCardProps) {
  return (
    <HomeCard
      tone="ink"
      piece="rook"
      heading={DAILY_TEST_CARD_HEADING}
      stats={[test && statusText(test)]}
      action={
        test && { to: DAILY_TEST_ROUTE_PATH, label: ACTION_TEXT[test.status] }
      }
    >
      {test?.status === 'in_progress' && (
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
