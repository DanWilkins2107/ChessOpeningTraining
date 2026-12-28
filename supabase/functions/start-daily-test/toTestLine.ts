import type { CombinedMoveTrees } from '../../../web/src/shared/CombinedMoveTrees/CombinedMoveTrees.ts';
import type { Exercise } from '../../../web/src/shared/Exercise/Exercise.ts';
import { movesToAsk } from '../../../web/src/shared/movesToAsk/movesToAsk.ts';
import { treeOf } from '../../../web/src/shared/treeOf/treeOf.ts';
import type { TestLine } from './TestLine.ts';

export function toTestLine(
  trees: CombinedMoveTrees[],
  exercise: Exercise,
): TestLine {
  const { type, side, startFen, path } = exercise;
  const asked = movesToAsk(treeOf(trees, exercise), exercise).map(
    (move) => move.path,
  );
  if (type === 'line' || type === 'otherColour') {
    const indexes = asked.map((upTo) => upTo.length - 1);
    return { type, side, startFen, path, asked: indexes };
  }
  const replies = asked.map((upTo) => upTo[path.length]);
  return { type, side, startFen, path, replies };
}
