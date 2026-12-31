import { changedMoves } from './elements/changedMoves/changedMoves';
import type { CombinedMoveTrees } from '../../../../../../shared/CombinedMoveTrees/CombinedMoveTrees';
import type { DerivedExercise } from '../../../../shared/DerivedExercise/DerivedExercise';
import type { Exercise } from '../../../../../../shared/Exercise/Exercise';
import { exerciseStatus } from '../../../../shared/exerciseStatus/exerciseStatus';

// The trees must hold the same moves before and after, so only confidences differ.
export function refreshExercises(
  exercises: DerivedExercise[],
  before: CombinedMoveTrees,
  after: CombinedMoveTrees,
): DerivedExercise[] {
  const changed = changedMoves(before, after);
  return exercises.map((exercise) =>
    changed.some((move) => mayUse(exercise, move))
      ? { ...exercise, status: exerciseStatus(after, exercise) }
      : exercise,
  );
}

// A status only uses moves on the way to its path's end, or after it for a split.
const mayUse = (
  { type, side, path }: Exercise,
  move: ReturnType<typeof changedMoves>[number],
) =>
  // An other-colour status uses both sides' trees.
  (side === move.side || type === 'otherColour') &&
  (startsWith(path, move.path) || startsWith(move.path, path));

const startsWith = (path: string[], start: string[]) =>
  start.every((san, index) => path[index] === san);
