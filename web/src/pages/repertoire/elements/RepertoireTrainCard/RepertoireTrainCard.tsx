import { TrainCard } from '../../../../elements/TrainCard/TrainCard';
import { useTrainingProgress } from '../useTrainingProgress/useTrainingProgress';

export function RepertoireTrainCard() {
  return <TrainCard {...useTrainingProgress()} />;
}
