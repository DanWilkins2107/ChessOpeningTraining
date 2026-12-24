import { TrainCard } from '../../shared/TrainCard/TrainCard';
import { useTrainingProgress } from './elements/useTrainingProgress/useTrainingProgress';

export function RepertoireTrainCard() {
  const { daysSinceLastTrained, movesTrainedToday } = useTrainingProgress();
  return (
    <TrainCard
      daysSinceLastTrained={daysSinceLastTrained}
      movesTrainedToday={movesTrainedToday}
    />
  );
}
