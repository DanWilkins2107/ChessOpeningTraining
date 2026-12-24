// fallow-ignore-file unused-file -- aaf71c83 2027-01-29 landed ahead of the training session (aaf71c83), its first consumer.
import type { Exercise } from '../../shared/Exercise/Exercise';
import type { ExercisePlay } from '../../shared/ExercisePlay/ExercisePlay';
import type { MoveNode } from '../../shared/MoveNode/MoveNode';
import { movesToAsk } from '../../shared/movesToAsk/movesToAsk';
import type { Side } from '../../shared/Side/Side';

// For the daily test: asks for every move from the first, apart from those already scored.
export function resumeExercise(
  trees: Record<Side, MoveNode[]>,
  exercise: Exercise,
  scored: string[][],
): ExercisePlay {
  const { side } = exercise;
  const scoredKeys = new Set(scored.map(key));
  const paths = movesToAsk(trees[side], exercise).map(({ path }) => path);
  return {
    side,
    toPlay: paths.filter((path) => !scoredKeys.has(key(path))),
    done: paths.filter((path) => scoredKeys.has(key(path))),
    missed: false,
  };
}

const key = (path: string[]) => path.join(' ');
