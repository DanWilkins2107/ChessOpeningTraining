import { findMoveNode } from '../../../../../../../../../../shared/findMoveNode/findMoveNode';
import type { MoveNode } from '../../../../../../../../../../shared/MoveNode/MoveNode';

export function commentAt(tree: MoveNode[], line: string[]) {
  return findMoveNode(tree, line)?.comment ?? '';
}
