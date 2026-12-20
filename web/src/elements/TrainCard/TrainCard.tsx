// fallow-ignore-file unused-file -- 54cc6649 2027-01-29 landed ahead of the repertoire page, its first consumer.
import { HomeCard } from '../../shared/HomeCard/HomeCard';
import knight from '../../shared/pieces/bN.svg';
import { TRAIN_ROUTE_PATH } from './TrainCard.constants';

type TrainCardProps = {
  daysSinceLastTrained: number | null;
  movesTrainedToday: number;
};

function lastTrainedText(days: number | null) {
  if (days === null) return 'Not trained yet';
  if (days === 0) return 'Last trained today';
  if (days === 1) return 'Last trained yesterday';
  return `Last trained ${days} days ago`;
}

function movesTrainedText(moves: number) {
  return `${moves} ${moves === 1 ? 'move' : 'moves'} trained today`;
}

export function TrainCard({
  daysSinceLastTrained,
  movesTrainedToday,
}: TrainCardProps) {
  return (
    <HomeCard
      tone="accent"
      piece={knight}
      heading="Train"
      stats={[
        lastTrainedText(daysSinceLastTrained),
        movesTrainedText(movesTrainedToday),
      ]}
      action={{ to: TRAIN_ROUTE_PATH, label: 'Start training' }}
    />
  );
}
