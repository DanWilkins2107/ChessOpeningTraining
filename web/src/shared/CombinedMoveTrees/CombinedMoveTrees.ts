import type { MoveNode } from '../MoveNode/MoveNode';
import type { Side } from '../Side/Side';

// The chosen trees that share a start position, merged for each side.
export type CombinedMoveTrees = Record<Side, MoveNode[]> & { startFen: string };
