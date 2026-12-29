import type { MoveNode } from '../MoveNode/MoveNode.ts';
import type { Side } from '../Side/Side.ts';

export type ChosenMoveTree = {
  id: string;
  side: Side;
  moves: MoveNode[];
  startFen?: string | null;
};
