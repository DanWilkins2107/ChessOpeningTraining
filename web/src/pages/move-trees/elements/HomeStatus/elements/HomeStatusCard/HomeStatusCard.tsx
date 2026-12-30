import { HomeCard } from '../../../../../../shared/HomeCard/HomeCard';
import { TRAIN_ROUTE_PATH } from '../../../../../train/router.constants';
import { MovesTrainedCard } from './elements/MovesTrainedCard/MovesTrainedCard';
import { useDailyTest } from './elements/useDailyTest/useDailyTest';

export function HomeStatusCard() {
  const { status } = useDailyTest();
  if (status === 'done') return <MovesTrainedCard />;
  return (
    <HomeCard
      tone="ink"
      piece="rook"
      heading={
        status === 'not_started'
          ? "You've not started your daily test"
          : "You've not completed your daily test"
      }
      stats={[]}
      action={{ to: TRAIN_ROUTE_PATH, label: 'Go to Training' }}
      linkCoversCard
    />
  );
}
