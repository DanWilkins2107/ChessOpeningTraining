import { ExerciseSession } from './elements/ExerciseSession/ExerciseSession';
import { STUB_EXERCISES } from './elements/stubExercises/stubExercises.constants';

export function TrainSession() {
  return <ExerciseSession exercises={STUB_EXERCISES} />;
}
