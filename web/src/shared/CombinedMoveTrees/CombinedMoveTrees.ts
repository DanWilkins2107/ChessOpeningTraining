import type { MoveNode } from '../MoveNode/MoveNode.ts';
import type { Side } from '../Side/Side.ts';

export type CombinedMoveTrees = Record<Side, MoveNode[]> & { startFen: string };
