import type { MoveTreeFolder } from '../MoveTreeFolder/MoveTreeFolder';
import type { MoveTreeSummary } from '../MoveTreeSummary/MoveTreeSummary';

export type SavedMoveTrees = {
  folders: MoveTreeFolder[];
  move_trees: MoveTreeSummary[];
};
