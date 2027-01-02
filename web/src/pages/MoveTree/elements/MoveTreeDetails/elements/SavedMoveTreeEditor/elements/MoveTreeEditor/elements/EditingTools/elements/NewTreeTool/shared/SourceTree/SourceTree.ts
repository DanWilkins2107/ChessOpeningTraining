import type { MoveNode } from '../../../../../../../../../../../../../../shared/MoveNode/MoveNode';
import type { Side } from '../../../../../../../../../../../../../../shared/Side/Side';

export type SourceTree = {
  name: string;
  side: Side;
  startFen: string | null;
  folderId: string | null;
  moves: MoveNode[];
  line: string[];
};
