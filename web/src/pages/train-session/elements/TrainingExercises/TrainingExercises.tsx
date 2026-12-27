import { useMemo } from 'react';
import { combineMoveTrees } from '../../../../elements/combineMoveTrees/combineMoveTrees';
import { useChosenMoveTrees } from '../../../../elements/useChosenMoveTrees/useChosenMoveTrees';
import { useExercises } from '../../../../elements/useExercises/useExercises';
import { useTrainMove } from '../../../../elements/useTrainMove/useTrainMove';
import { TrainSessionLoading } from '../../shared/TrainSessionLoading/TrainSessionLoading';
import { ExerciseSession } from './elements/ExerciseSession/ExerciseSession';
import { NothingToTrain } from './elements/NothingToTrain/NothingToTrain';

export function TrainingExercises() {
  const chosenTrees = useChosenMoveTrees();
  const combined = useMemo(() => combineMoveTrees(chosenTrees), [chosenTrees]);
  const { trees, exercises } = useExercises(combined);
  const { trainMove, outOfSync } = useTrainMove(chosenTrees);
  // TODO ffd90721 2027-02-25: include own splits once their design is agreed.
  const trainable = exercises.filter(({ type }) => type !== 'ownSplit');

  if (outOfSync) return <TrainSessionLoading />;
  return trainable.length === 0 ? (
    <NothingToTrain hasMoveTrees={chosenTrees.length > 0} />
  ) : (
    <ExerciseSession
      trees={trees}
      exercises={trainable}
      onScore={(move) => void trainMove(move)}
    />
  );
}
