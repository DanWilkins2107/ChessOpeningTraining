// fallow-ignore-file unused-file -- 3c64798f 2027-01-29 landed ahead of Exercises (c42b3cac), its first consumer.
import type { MoveNode } from '../MoveNode/MoveNode';
import type { Side } from '../Side/Side';

export type ChosenMoveTree = {
  id: string;
  side: Side;
  moves: MoveNode[];
  startFen?: string | null;
};
