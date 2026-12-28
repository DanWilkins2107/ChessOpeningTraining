import type { MoveNode } from '../MoveNode/MoveNode.ts';
import { movesAfter } from '../movesAfter/movesAfter.ts';

export const replyConfidences = (tree: MoveNode[], path: string[]): number[] =>
  movesAfter(tree, path).map((reply) => reply.confidence ?? 0);
