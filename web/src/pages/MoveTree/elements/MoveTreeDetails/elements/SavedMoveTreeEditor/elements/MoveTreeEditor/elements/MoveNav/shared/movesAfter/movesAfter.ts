import { findMoveNode } from '../../../../../../../../../../../../shared/findMoveNode/findMoveNode';
import type { MoveNode } from '../../../../../../../../../../../../shared/MoveNode/MoveNode';

export const movesAfter = (tree: MoveNode[], line: string[]) =>
  line.length === 0 ? tree : (findMoveNode(tree, line)?.children ?? []);
