import { movesWithChangedConfidence } from './elements/movesWithChangedConfidence/movesWithChangedConfidence';
import type { CombinedMoveTrees } from '../../../../../../shared/CombinedMoveTrees/CombinedMoveTrees';
import type { DerivedExercise } from '../../shared/DerivedExercise/DerivedExercise';
import type { Exercise } from '../../../../../../shared/Exercise/Exercise';
import { exerciseStatus } from '../../shared/exerciseStatus/exerciseStatus';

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

const statusMayUseMove = (
  { type, side, path }: Exercise,
  move: ReturnType<typeof movesWithChangedConfidence>[number],
) =>
  (side === move.side || type === 'otherColour') &&
  (startsWith(path, move.path) || startsWith(move.path, path));

const startsWith = (path: string[], start: string[]) =>
  start.every((san, index) => path[index] === san);
