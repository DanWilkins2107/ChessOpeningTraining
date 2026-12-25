// fallow-ignore-file unused-file -- aaf71c83 2027-01-29 landed ahead of the training session (aaf71c83), its first consumer.
import { findMoveNode } from '../findMoveNode/findMoveNode';
import type { MoveNode } from '../MoveNode/MoveNode';

export const movesAfter = (tree: MoveNode[], path: string[]): MoveNode[] =>
  path.length === 0 ? tree : (findMoveNode(tree, path)?.children ?? []);
