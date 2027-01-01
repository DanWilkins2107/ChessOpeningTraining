// fallow-ignore-file unused-file -- 5fe722b7 2027-01-29 landed ahead of the daily test (5fe722b7), its first consumer.
import type { CombinedMoveTrees } from '../../shared/CombinedMoveTrees/CombinedMoveTrees';
import type { Exercise } from '../../shared/Exercise/Exercise';
import type { ExercisePlay } from '../../shared/ExercisePlay/ExercisePlay';
import { movesToAsk } from '../../shared/movesToAsk/movesToAsk';
import { pathKey } from './elements/pathKey/pathKey';
import { treeOf } from '../../shared/treeOf/treeOf';

export function resumeExercise(
  trees: CombinedMoveTrees[],
  exercise: Exercise,
  scored: string[][],
): ExercisePlay {
  const { type, side, startFen } = exercise;
  const scoredKeys = new Set(scored.map(pathKey));
  const paths = movesToAsk(treeOf(trees, exercise), exercise).map(
    ({ path }) => path,
  );
  return {
    type,
    side,
    startFen,
    toPlay: paths.filter((path) => !scoredKeys.has(pathKey(path))),
    done: paths.filter((path) => scoredKeys.has(pathKey(path))),
    missed: false,
  };
}
