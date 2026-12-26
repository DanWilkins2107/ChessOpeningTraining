import type { MoveNode } from '../../../../../../../../../../../../shared/MoveNode/MoveNode';

export function promoteMove(tree: MoveNode[], line: string[]): MoveNode[] {
  const [san, ...rest] = line;
  if (san === undefined) return tree;

  const index = tree.findIndex((node) => node.san === san);
  if (index === -1) throw new Error(`${san} is not in the tree`);

  const node = tree[index];
  if (rest.length > 0) {
    const children = promoteMove(node.children, rest);
    if (children === node.children) return tree;
    return tree.map((other) =>
      other === node ? { ...node, children } : other,
    );
  }

  if (index === 0) return tree;
  return [
    ...tree.slice(0, index - 1),
    node,
    tree[index - 1],
    ...tree.slice(index + 1),
  ];
}
