// fallow-ignore-file unused-file -- cbef563b 2027-01-29 split out of the exercise statuses, unused until the training session (aaf71c83).
import type { MoveNode } from '../../shared/MoveNode/MoveNode';
import { Side } from '../../shared/Side/Side';

export const quizzedConfidences = (
  side: Side,
  tree: MoveNode[],
  path: string[],
): number[] => {
  const opponentParity = side === Side.White ? 1 : 0;
  return positionsAlong(tree, path).flatMap((nodes, index) =>
    index % 2 === opponentParity && isOnlyChild(nodes, path[index])
      ? [find(nodes, path[index])?.confidence ?? 0]
      : [],
  );
};
const positionsAlong = (tree: MoveNode[], path: string[]): MoveNode[][] => {
  const positions: MoveNode[][] = [];
  let nodes = tree;
  for (const san of path) {
    positions.push(nodes);
    nodes = find(nodes, san)?.children ?? [];
  }
  return positions;
};

const find = (nodes: MoveNode[], san: string) =>
  nodes.find((candidate) => candidate.san === san);

const isOnlyChild = (nodes: MoveNode[], san: string) =>
  nodes.every((candidate) => candidate.san === san);
