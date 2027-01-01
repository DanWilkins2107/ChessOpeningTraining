import type { MoveNode } from '../../../../../../../../../../../../../../../../../../../../shared/MoveNode/MoveNode';

export function lineMoves(
  tree: MoveNode[],
  line: string[],
  movesAfterLine: MoveNode[] = [],
): MoveNode[] {
  if (line.length === 0) return movesAfterLine;
  const [san, ...laterMoves] = line;
  const node = tree.find((candidate) => candidate.san === san);
  if (node === undefined) return [];

  const copy: MoveNode = {
    san: node.san,
    children: lineMoves(node.children, laterMoves, movesAfterLine),
  };
  if (node.comment) copy.comment = node.comment;
  return [copy];
}
