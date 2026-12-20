// fallow-ignore-file unused-file -- cbef563b 2027-01-29 split out of the exercise statuses, unused until the training session (aaf71c83).
import type { MoveNode } from '../../shared/MoveNode/MoveNode';
import { Side } from '../../shared/Side/Side';

export const ownConfidences = (
  side: Side,
  tree: MoveNode[],
  path: string[],
): number[] => {
  // White plays the even path indexes, black the odd ones.
  const firstOwnIndex = side === Side.White ? 0 : 1;
  return confidences(tree, path).filter(
    (_, index) => index % 2 === firstOwnIndex,
  );
};

const confidences = (tree: MoveNode[], path: string[]): number[] => {
  let nodes: MoveNode[] | undefined = tree;
  return path.map((san) => {
    const node = nodes?.find((candidate) => candidate.san === san);
    nodes = node?.children;
    return node?.confidence ?? 0;
  });
};
