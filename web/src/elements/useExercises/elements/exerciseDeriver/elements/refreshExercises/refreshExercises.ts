import { movesWithChangedConfidence } from './elements/movesWithChangedConfidence/movesWithChangedConfidence';
import type { CombinedMoveTrees } from '../../../../../../shared/CombinedMoveTrees/CombinedMoveTrees';
import type { DerivedExercise } from '../../shared/DerivedExercise/DerivedExercise';
import { exerciseStatus } from '../../shared/exerciseStatus/exerciseStatus';
import { statusMayUseMove } from './elements/statusMayUseMove/statusMayUseMove';

export function refreshExercises(
  exercises: DerivedExercise[],
  before: CombinedMoveTrees,
  after: CombinedMoveTrees,
): DerivedExercise[] {
  const movesWithNewConfidence = movesWithChangedConfidence(before, after);
  return exercises.map((exercise) =>
    movesWithNewConfidence.some((move) => statusMayUseMove(exercise, move))
      ? { ...exercise, status: exerciseStatus(after, exercise) }
      : exercise,
  );
}
