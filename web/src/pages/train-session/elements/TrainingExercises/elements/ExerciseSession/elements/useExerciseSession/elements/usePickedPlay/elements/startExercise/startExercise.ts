import type { CombinedMoveTrees } from '../../../../../../../../../../../../shared/CombinedMoveTrees/CombinedMoveTrees';
import type { Exercise } from '../../../../../../../../../../../../shared/Exercise/Exercise';
import type { ExercisePlay } from '../../../../../../../../../../../../shared/ExercisePlay/ExercisePlay';
import { maxConfidence } from '../../../../../../../../../../../../shared/maxConfidence/maxConfidence';
import { movesToAsk } from '../../../../../../../../../../../../shared/movesToAsk/movesToAsk';
import { treeOf } from '../../../../../../../../../../../../shared/treeOf/treeOf';
import { whoseMove } from '../../../../../../../../../../../../shared/whoseMove/whoseMove';

export function startExercise(
  trees: CombinedMoveTrees[],
  exercise: Exercise,
): ExercisePlay {
  const { type, side, startFen } = exercise;
  const asked = movesToAsk(treeOf(trees, exercise), exercise);
  const inOrder = type === 'line' || type === 'otherColour';
  const firstToLearn = asked.findIndex(
    ({ path, confidence }) =>
      confidence < maxConfidence(whoseMove(side, startFen, path.length - 1)),
  );
  const start = inOrder ? Math.max(firstToLearn, 0) : 0;
  return {
    type,
    side,
    startFen,
    toPlay: asked.slice(start).map(({ path }) => path),
    done: [],
    missed: false,
  };
}
