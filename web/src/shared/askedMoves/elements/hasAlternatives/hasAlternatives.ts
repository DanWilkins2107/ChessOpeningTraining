import { findMoveNode } from '../../../findMoveNode/findMoveNode.ts';
import type { MoveNode } from '../../../MoveNode/MoveNode.ts';
import { movesAfter } from '../../../movesAfter/movesAfter.ts';

export const hasAlternatives = (tree: MoveNode[], path: string[]) =>
  findMoveNode(tree, path) !== undefined &&
  movesAfter(tree, path.slice(0, -1)).length > 1;
