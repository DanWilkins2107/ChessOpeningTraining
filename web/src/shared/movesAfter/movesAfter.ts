import { findMoveNode } from '../findMoveNode/findMoveNode';
import type { MoveNode } from '../MoveNode/MoveNode';

export const movesAfter = (tree: MoveNode[], path: string[]): MoveNode[] =>
  path.length === 0 ? tree : (findMoveNode(tree, path)?.children ?? []);
