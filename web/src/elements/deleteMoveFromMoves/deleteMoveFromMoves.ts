// fallow-ignore-file unused-file -- ef93ff81 2027-01-29 landed ahead of delete move in the editor (47843510), its first consumer.
import type { MoveNode } from '../../shared/MoveNode/MoveNode';

export function deleteMoveFromMoves(
  tree: MoveNode[],
  path: string[],
): MoveNode[] {
  const [san, ...rest] = path;
  if (!tree.some((node) => node.san === san)) {
    throw new Error(`No move ${san} in the tree`);
  }
  if (rest.length === 0) return tree.filter((node) => node.san !== san);

  return tree.map((node) =>
    node.san === san
      ? { ...node, children: deleteMoveFromMoves(node.children, rest) }
      : node,
  );
}
