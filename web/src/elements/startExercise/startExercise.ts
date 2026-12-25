// fallow-ignore-file unused-file -- aaf71c83 2027-01-29 landed ahead of the training session (aaf71c83), its first consumer.
import type { Exercise } from '../../shared/Exercise/Exercise';
import type { ExercisePlay } from '../../shared/ExercisePlay/ExercisePlay';
import { maxConfidence } from '../../shared/maxConfidence/maxConfidence';
import type { MoveNode } from '../../shared/MoveNode/MoveNode';
import { movesToAsk } from '../../shared/movesToAsk/movesToAsk';
import type { Side } from '../../shared/Side/Side';

export function startExercise(
  trees: Record<Side, MoveNode[]>,
  exercise: Exercise,
): ExercisePlay {
  const { type, side } = exercise;
  const asked = movesToAsk(trees[side], exercise);
  const inOrder = type === 'line' || type === 'otherColour';
  const firstToLearn = asked.findIndex(
    ({ path, confidence }) => confidence < maxConfidence(path.length, side),
  );
  const start = inOrder ? Math.max(firstToLearn, 0) : 0;
  return {
    type,
    side,
    toPlay: asked.slice(start).map(({ path }) => path),
    done: [],
    missed: false,
  };
}
