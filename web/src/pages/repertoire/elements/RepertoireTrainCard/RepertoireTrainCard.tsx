import { TrainCard } from '../TrainCard/TrainCard';
import { useTrainingProgress } from '../useTrainingProgress/useTrainingProgress';

export function RepertoireTrainCard() {
  const { daysSinceLastTrained, movesTrainedToday } = useTrainingProgress();
  return (
    <TrainCard
      daysSinceLastTrained={daysSinceLastTrained}
      movesTrainedToday={movesTrainedToday}
    />
  );
}
