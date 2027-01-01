import { z } from '../../../../../../z';
import { folderSchema } from './elements/folderSchema/folderSchema';
import { moveTreeSummarySchema } from './elements/moveTreeSummarySchema/moveTreeSummarySchema';

// Each table's schema matches its generated row type exactly, so a new, renamed
// or retyped column fails typecheck until it's added there. It then drops the
// columns get_repertoire doesn't return. Zod can't build a schema from a
// TypeScript type, and the RPC only returns `Json`.
export const savedMoveTreesSchema = z.object({
  folders: z.array(folderSchema),
  move_trees: z.array(moveTreeSummarySchema),
});
