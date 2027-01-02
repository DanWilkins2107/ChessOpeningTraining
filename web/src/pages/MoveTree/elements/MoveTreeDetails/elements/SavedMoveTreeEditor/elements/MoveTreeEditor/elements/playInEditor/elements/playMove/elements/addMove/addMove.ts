import type { MoveNode } from '../../../../../../../../../../../../../../shared/MoveNode/MoveNode';

export function addMove(
  nodes: MoveNode[],
  line: string[],
  san: string,
): MoveNode[] {
  const [next, ...rest] = line;
  if (next === undefined) {
    return nodes.some((node) => node.san === san)
      ? nodes
      : [...nodes, { san, children: [] }];
  }

  const index = nodes.findIndex((node) => node.san === next);
  if (index === -1) {
    throw new Error(`${next} is not in the tree`);
  }

  return nodes.map((node, i) =>
    i === index
      ? { ...node, children: addMove(node.children, rest, san) }
      : node,
  );
}
