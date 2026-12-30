import { HomeCard } from '../../../../../../../../shared/HomeCard/HomeCard';
import { TRAIN_ROUTE_PATH } from '../../../../../../../train/router.constants';
import { useMovesTrainedToday } from './elements/useMovesTrainedToday/useMovesTrainedToday';

function movesText(moves: number) {
  if (moves === 0) return "You've not trained any moves today";
  return `You've trained ${moves} ${moves === 1 ? 'move' : 'moves'} today`;
}

export function MovesTrainedCard() {
  return (
    <HomeCard
      tone="accent"
      piece="knight"
      heading={movesText(useMovesTrainedToday())}
      stats={[]}
      action={{ to: TRAIN_ROUTE_PATH, label: 'Go to Training' }}
      linkCoversCard
    />
  );
}
