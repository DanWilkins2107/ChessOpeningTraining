import { STUB_EXERCISES } from './elements/stubExercises/stubExercises.constants';
import { TrainingExercises } from './elements/TrainingExercises/TrainingExercises';

export function TrainSession() {
  return <TrainingExercises exercises={STUB_EXERCISES} hasMoveTrees />;
}
