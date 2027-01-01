import { HomeCard } from '../../../../../../../../shared/HomeCard/HomeCard';
import { TRAIN_ROUTE_PATH } from '../../../../../../../train/router.constants';
import { useMovesTrainedToday } from './elements/useMovesTrainedToday/useMovesTrainedToday';

function movesTrainedHeading(movesTrainedToday: number) {
  if (movesTrainedToday === 0) return "You've not trained any moves today";
  return `You've trained ${movesTrainedToday} ${movesTrainedToday === 1 ? 'move' : 'moves'} today`;
}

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
