import { STUB_EXERCISES } from './elements/stubExercises/stubExercises.constants';
import { TrainingExercises } from './elements/TrainingExercises/TrainingExercises';

export function TrainSession() {
  // TODO bb2ed448 2027-02-25: replace both props with the user's own data.
  return <TrainingExercises exercises={STUB_EXERCISES} hasMoveTrees />;
}
