// fallow-ignore-file unused-file -- cbef563b 2027-01-29 landed ahead of the line picker, which uses it through deriveExercises.
import type { MoveNode } from '../../../../../../shared/MoveNode/MoveNode';

export const branchingPaths = (
  nodes: MoveNode[],
  path: string[] = [],
): string[][] => [
  ...(nodes.length >= 2 ? [path] : []),
  ...nodes.flatMap((node) =>
    branchingPaths(node.children, [...path, node.san]),
  ),
];
