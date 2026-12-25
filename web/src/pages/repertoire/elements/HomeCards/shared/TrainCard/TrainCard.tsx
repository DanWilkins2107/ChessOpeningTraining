import { HomeCard } from '../../../../../../shared/HomeCard/HomeCard';
import knight from '../../../../../../shared/pieces/bN.svg';
import { TRAIN_ROUTE_PATH } from '../../../../../train/router.constants';
import { TRAIN_CARD_HEADING } from './TrainCard.constants';

type TrainCardProps = {
  daysSinceLastTrained: number | null;
  movesTrainedToday: number;
};

// One line: today's move count if trained today, else when they last trained.
function progressText(days: number | null, movesToday: number) {
  if (days === null) return 'Get started by training your moves';
  if (days === 0)
    return `${movesToday} ${movesToday === 1 ? 'move' : 'moves'} trained today`;
  if (days === 1) return 'Last trained yesterday';
  return `Last trained ${days} days ago`;
}

export function TrainCard({
  daysSinceLastTrained,
  movesTrainedToday,
}: TrainCardProps) {
  return (
    <HomeCard
      tone="accent"
      piece={knight}
      heading={TRAIN_CARD_HEADING}
      stats={[progressText(daysSinceLastTrained, movesTrainedToday)]}
      action={{ to: TRAIN_ROUTE_PATH, label: 'Start training' }}
    />
  );
}
