import type { MoveNode } from '../MoveNode/MoveNode';
import { movesAfter } from '../movesAfter/movesAfter';

export const replyConfidences = (tree: MoveNode[], path: string[]): number[] =>
  movesAfter(tree, path).map((reply) => reply.confidence ?? 0);
