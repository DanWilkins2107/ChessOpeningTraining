import { DAILY_TEST_LINES } from '../../../../../../shared/dailyTestLines/dailyTestLines.constants';
import { HomeCard } from '../../../../../../shared/HomeCard/HomeCard';
import { TRAIN_ROUTE_PATH } from '../../../../../train/router.constants';
import { MovesTrainedCard } from './elements/MovesTrainedCard/MovesTrainedCard';
import { useDailyTest } from './elements/useDailyTest/useDailyTest';

export function HomeStatusCard() {
  const test = useDailyTest();
  if (test.status === 'done') return <MovesTrainedCard />;
  return (
    <HomeCard
      tone="ink"
      piece="rook"
      heading={
        test.status === 'not_started'
          ? "You've not started your daily test"
          : `You've done ${test.linesDone} of ${DAILY_TEST_LINES} lines in your daily test`
      }
      stats={[]}
      action={{ to: TRAIN_ROUTE_PATH, label: 'Go to Training' }}
      linkCoversCard
    />
  );
}
