// fallow-ignore-file unused-file -- cbef563b 2027-01-29 split out of the exercise statuses, unused until the training session (aaf71c83).
import { findMoveNode } from '../../shared/findMoveNode/findMoveNode';
import type { MoveNode } from '../../shared/MoveNode/MoveNode';

export const replyConfidences = (tree: MoveNode[], path: string[]): number[] =>
  movesAfter(tree, path).map((reply) => reply.confidence ?? 0);

const movesAfter = (tree: MoveNode[], path: string[]): MoveNode[] =>
  path.length === 0 ? tree : (findMoveNode(tree, path)?.children ?? []);
