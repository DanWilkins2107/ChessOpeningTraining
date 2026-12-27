import { ExerciseSession } from './elements/ExerciseSession/ExerciseSession';
import { NothingToTrain } from './elements/NothingToTrain/NothingToTrain';
import { STUB_EXERCISES } from './elements/stubExercises/stubExercises.constants';

export function TrainSession({
  exercises = STUB_EXERCISES,
  hasMoveTrees = true,
}) {
  return exercises.length === 0 ? (
    <NothingToTrain hasMoveTrees={hasMoveTrees} />
  ) : (
    <ExerciseSession exercises={exercises} />
  );
}
