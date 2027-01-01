import type { MoveNode } from '../../../MoveNode/MoveNode';
import type { Side } from '../../../Side/Side';

export type SidedTree = { side: Side; startFen: string; moves: MoveNode[] };
