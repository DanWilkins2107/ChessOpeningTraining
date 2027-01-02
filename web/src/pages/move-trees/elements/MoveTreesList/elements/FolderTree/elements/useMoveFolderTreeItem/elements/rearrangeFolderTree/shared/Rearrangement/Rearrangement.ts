import type { SavedMoveTrees } from '../../../../../../../../../../../../shared/SavedMoveTrees/SavedMoveTrees';

export type Rearrangement = {
  savedMoveTrees: SavedMoveTrees;
  parentId: string | null;
  position: number;
};
