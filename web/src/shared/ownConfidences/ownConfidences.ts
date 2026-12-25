// fallow-ignore-file unused-file -- cbef563b 2027-01-29 split out of the exercise statuses, unused until the training session (aaf71c83).
import type { MoveNode } from '../MoveNode/MoveNode';
import type { Side } from '../Side/Side';
import { whoseMove } from '../whoseMove/whoseMove';

export const ownConfidences = (
  side: Side,
  tree: MoveNode[],
  path: string[],
  startFen: string,
): number[] =>
  confidences(tree, path).filter(
    (_, index) => whoseMove(side, startFen, index) === 'own',
  );

const confidences = (tree: MoveNode[], path: string[]): number[] => {
  let nodes: MoveNode[] | undefined = tree;
  return path.map((san) => {
    const node = nodes?.find((candidate) => candidate.san === san);
    nodes = node?.children;
    return node?.confidence ?? 0;
  });
};
