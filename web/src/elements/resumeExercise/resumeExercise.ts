// fallow-ignore-file unused-file -- aaf71c83 2027-01-29 landed ahead of the training session (aaf71c83), its first consumer.
import type { CombinedMoveTrees } from '../../shared/CombinedMoveTrees/CombinedMoveTrees';
import type { Exercise } from '../../shared/Exercise/Exercise';
import type { ExercisePlay } from '../../shared/ExercisePlay/ExercisePlay';
import { movesToAsk } from '../../shared/movesToAsk/movesToAsk';
import { treeOf } from '../../shared/treeOf/treeOf';

export function resumeExercise(
  trees: CombinedMoveTrees[],
  exercise: Exercise,
  scored: string[][],
): ExercisePlay {
  const { type, side, startFen } = exercise;
  const scoredKeys = new Set(scored.map(key));
  const paths = movesToAsk(treeOf(trees, exercise), exercise).map(
    ({ path }) => path,
  );
  return {
    type,
    side,
    startFen,
    toPlay: paths.filter((path) => !scoredKeys.has(key(path))),
    done: paths.filter((path) => scoredKeys.has(key(path))),
    missed: false,
  };
}

const key = (path: string[]) => path.join(' ');
