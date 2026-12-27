import type { ExercisePlay } from '../../../../shared/ExercisePlay/ExercisePlay';
import { ExerciseSession } from './elements/ExerciseSession/ExerciseSession';
import { NothingToTrain } from './elements/NothingToTrain/NothingToTrain';

type TrainingExercisesProps = {
  exercises: ExercisePlay[];
  hasMoveTrees: boolean;
};

export function TrainingExercises({
  exercises,
  hasMoveTrees,
}: TrainingExercisesProps) {
  return exercises.length === 0 ? (
    <NothingToTrain hasMoveTrees={hasMoveTrees} />
  ) : (
    <ExerciseSession exercises={exercises} />
  );
}
