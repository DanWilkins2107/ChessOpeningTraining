// fallow-ignore-file unused-file -- cbef563b 2027-01-29 split out of the exercise statuses, unused until the training session (aaf71c83).
import type { MoveNode } from '../MoveNode/MoveNode';
import type { Side } from '../Side/Side';
import { whoseMove } from '../whoseMove/whoseMove';

export const quizzedConfidences = (
  side: Side,
  tree: MoveNode[],
  path: string[],
  startFen: string,
): number[] =>
  positionsAlong(tree, path).flatMap((nodes, index) =>
    whoseMove(side, startFen, index) === 'opponent' &&
    isOnlyChild(nodes, path[index])
      ? [find(nodes, path[index])?.confidence ?? 0]
      : [],
  );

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
