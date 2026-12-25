// fallow-ignore-file unused-file -- cbef563b 2027-01-29 split out of the exercise statuses, unused until the training session (aaf71c83).
import type { MoveNode } from '../MoveNode/MoveNode';
import { movesAfter } from '../movesAfter/movesAfter';

export const replyConfidences = (tree: MoveNode[], path: string[]): number[] =>
  movesAfter(tree, path).map((reply) => reply.confidence ?? 0);
