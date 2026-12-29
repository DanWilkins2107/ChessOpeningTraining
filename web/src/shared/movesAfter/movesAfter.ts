import { findMoveNode } from '../findMoveNode/findMoveNode.ts';
import type { MoveNode } from '../MoveNode/MoveNode.ts';

export const movesAfter = (tree: MoveNode[], path: string[]): MoveNode[] =>
  path.length === 0 ? tree : (findMoveNode(tree, path)?.children ?? []);
