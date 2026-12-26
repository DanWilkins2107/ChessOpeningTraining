import type { MoveNode } from '../../../../../../../../../../../../shared/MoveNode/MoveNode';

export function makeMainLine(tree: MoveNode[], line: string[]): MoveNode[] {
  const [san, ...rest] = line;
  if (san === undefined) return tree;

  const node = tree.find((candidate) => candidate.san === san);
  if (node === undefined) throw new Error(`${san} is not in the tree`);

  const children = makeMainLine(node.children, rest);
  if (node === tree[0] && children === node.children) return tree;
  return [{ ...node, children }, ...tree.filter((other) => other !== node)];
}
