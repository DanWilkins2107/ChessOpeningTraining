import type { MoveNode } from '../MoveNode/MoveNode.ts';
import type { Side } from '../Side/Side.ts';

// The chosen trees that share a start position, merged for each side.
export type CombinedMoveTrees = Record<Side, MoveNode[]> & { startFen: string };
