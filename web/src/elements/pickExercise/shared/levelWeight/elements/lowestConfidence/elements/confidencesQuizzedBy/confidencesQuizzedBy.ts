import type { Exercise } from '../../../../../../../../shared/Exercise/Exercise';
import type { MoveNode } from '../../../../../../../../shared/MoveNode/MoveNode';
import { ownConfidences } from '../../../../../../../../shared/ownConfidences/ownConfidences';
import { quizzedConfidences } from '../../../../../../../../shared/quizzedConfidences/quizzedConfidences';
import { replyConfidences } from '../../../../../../../../shared/replyConfidences/replyConfidences';

export const confidencesQuizzedBy = (
  tree: MoveNode[],
  { type, side, startFen, path }: Exercise,
): number[] => {
  if (type === 'line') return ownConfidences(side, tree, path, startFen);
  if (type === 'split' || type === 'ownSplit')
    return replyConfidences(tree, path);
  return quizzedConfidences(side, tree, path, startFen);
};
