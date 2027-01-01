import type { MoveNode } from '../../../MoveNode/MoveNode';
import type { Side } from '../../../Side/Side';

export type NewMoveTree = {
  folderId: string | null;
  name: string;
  side: Side;
  startFen?: string | null;
  moves?: MoveNode[];
};
