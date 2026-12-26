import type { MoveNode } from '../../../../../../../../../../../../../../../../../../shared/MoveNode/MoveNode';

export function lineMoves(tree: MoveNode[], line: string[]): MoveNode[] {
  const [san, ...laterMoves] = line;
  const node = tree.find((candidate) => candidate.san === san);
  if (node === undefined) return [];

  const copy: MoveNode = {
    san: node.san,
    children: lineMoves(node.children, laterMoves),
  };
  if (node.comment) copy.comment = node.comment;
  return [copy];
}
