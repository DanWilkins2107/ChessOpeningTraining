import type { ExerciseStatus } from '../../../../../../../../shared/ExerciseStatus/ExerciseStatus.ts';
import { findMoveNode } from '../../../../../../../../shared/findMoveNode/findMoveNode.ts';
import { lineStatus } from '../lineStatus/lineStatus.ts';
import { mapMovesToLineArray } from '../../../../../../../../shared/mapMovesToLineArray/mapMovesToLineArray.ts';
import { maxConfidence } from '../../../../../../../../shared/maxConfidence/maxConfidence.ts';
import type { MoveNode } from '../../../../../../../../shared/MoveNode/MoveNode.ts';
import { replyConfidences } from '../../../../../../../../shared/replyConfidences/replyConfidences.ts';
import type { Side } from '../../../../../../../../shared/Side/Side.ts';
import type { whoseMove } from '../../../../../../../../shared/whoseMove/whoseMove.ts';

export const allMovesStatus = (
  side: Side,
  tree: MoveNode[],
  path: string[],
  startFen: string,
  mover: ReturnType<typeof whoseMove>,
): ExerciseStatus => {
  const moves = path.length === 0 ? tree : findMoveNode(tree, path)?.children;
  const lines = mapMovesToLineArray(moves ?? []).map((line) => [
    ...path,
    ...line,
  ]);
  if (
    lines.every((line) => lineStatus(side, tree, line, startFen) === 'unseen')
  ) {
    return 'unseen';
  }
  const max = maxConfidence(mover);
  return replyConfidences(tree, path).every((confidence) => confidence === max)
    ? 'finished'
    : 'active';
};
