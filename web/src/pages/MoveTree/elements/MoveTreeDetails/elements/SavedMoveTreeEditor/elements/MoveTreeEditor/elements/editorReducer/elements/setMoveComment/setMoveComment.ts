import type { MoveNode } from '../../../../../../../../../../../../shared/MoveNode/MoveNode';

// A blank comment is no comment: saved moves can't hold an empty one.
export const setMoveComment = (
  tree: MoveNode[],
  [san, ...rest]: string[],
  text: string,
): MoveNode[] =>
  tree.map((node) => {
    if (node.san !== san) return node;
    if (rest.length > 0)
      return { ...node, children: setMoveComment(node.children, rest, text) };
    return { ...node, comment: text.trim() ? text : undefined };
  });
