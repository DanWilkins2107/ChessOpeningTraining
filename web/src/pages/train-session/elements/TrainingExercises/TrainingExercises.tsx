import { useMemo } from 'react';
import { combineMoveTrees } from '../../../../elements/combineMoveTrees/combineMoveTrees';
import { useChosenMoveTrees } from './elements/useChosenMoveTrees/useChosenMoveTrees';
import { useExercises } from '../../../../elements/useExercises/useExercises';
import { useConfidences } from '../../../../shared/useConfidences/useConfidences';
import { useTrainMove } from './elements/useTrainMove/useTrainMove';
import { TrainSessionLoading } from '../../shared/TrainSessionLoading/TrainSessionLoading';
import { ExerciseSession } from './elements/ExerciseSession/ExerciseSession';
import { NothingToTrain } from './elements/NothingToTrain/NothingToTrain';

export function TrainingExercises() {
  const chosenTrees = useChosenMoveTrees();
  const combinedTrees = useMemo(
    () => combineMoveTrees(chosenTrees),
    [chosenTrees],
  );
  // The page fetched these when it opened. Without this, slow trees would make
  // them download a second time.
  const confidences = useConfidences({ refetchOnMount: false });
  const { trees, exercises } = useExercises(combinedTrees, confidences);
  const { trainMove, outOfSync } = useTrainMove(chosenTrees);

  if (outOfSync) return <TrainSessionLoading />;
  return exercises.length === 0 ? (
    <NothingToTrain hasMoveTrees={chosenTrees.length > 0} />
  ) : (
    <ExerciseSession
      trees={trees}
      exercises={exercises}
      onScore={(move) => void trainMove(move)}
    />
  );
}
