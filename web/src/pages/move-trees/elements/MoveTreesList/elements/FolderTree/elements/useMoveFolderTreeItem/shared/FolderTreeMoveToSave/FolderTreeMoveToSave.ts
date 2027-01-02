import type { PostgrestError } from '@supabase/supabase-js';
import type { SavedMoveTrees } from '../../../../../../../../../../shared/SavedMoveTrees/SavedMoveTrees';
import type { TreeDrag } from '../../../../shared/TreeDrag/TreeDrag';

export type FolderTreeMoveToSave = {
  drag: TreeDrag;
  parentId: string | null;
  position: number;
  previous: SavedMoveTrees;
  failureBefore: PostgrestError | null;
};
