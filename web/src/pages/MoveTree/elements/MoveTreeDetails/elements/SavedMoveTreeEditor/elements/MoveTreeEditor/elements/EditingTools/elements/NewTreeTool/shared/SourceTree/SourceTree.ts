import type { MoveNode } from '../../../../../../../../../../../../../../shared/MoveNode/MoveNode';
import type { Side } from '../../../../../../../../../../../../../../shared/Side/Side';

// The tree a new one is started from, at the end of line.
export type SourceTree = {
  name: string;
  side: Side;
  startFen: string | null;
  folderId: string | null;
  moves: MoveNode[];
  line: string[];
};
