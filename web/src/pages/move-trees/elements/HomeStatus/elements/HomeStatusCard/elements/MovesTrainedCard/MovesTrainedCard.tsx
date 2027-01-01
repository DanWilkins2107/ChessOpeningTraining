import { HomeCard } from '../../../../../../../../shared/HomeCard/HomeCard';
import { TRAIN_ROUTE_PATH } from '../../../../../../../train/router.constants';
import { movesTrainedHeading } from './elements/movesTrainedHeading/movesTrainedHeading';
import { useMovesTrainedToday } from './elements/useMovesTrainedToday/useMovesTrainedToday';

export function MovesTrainedCard() {
  return (
    <HomeCard
      tone="accent"
      piece="knight"
      heading={movesTrainedHeading(useMovesTrainedToday())}
      stats={[]}
      action={{ to: TRAIN_ROUTE_PATH, label: 'Go to Training' }}
      linkCoversCard
    />
  );
}
