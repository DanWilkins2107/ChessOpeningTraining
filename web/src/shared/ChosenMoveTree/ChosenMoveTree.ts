import type { MoveNode } from '../MoveNode/MoveNode';
import type { Side } from '../Side/Side';

export type ChosenMoveTree = {
  id: string;
  side: Side;
  moves: MoveNode[];
  startFen?: string | null;
};
