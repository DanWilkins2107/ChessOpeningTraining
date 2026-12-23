// fallow-ignore-file unused-file -- ef93ff81 2027-01-29 landed ahead of the move tree board + title (e62ad75f), its first consumer.
import { z } from '../../z';
import { mapMovesToLineArray } from '../mapMovesToLineArray/mapMovesToLineArray';
import type { MoveNode } from '../../shared/MoveNode/MoveNode';

// move_trees.moves is checked against this shape by validate_move_tree_moves (supabase/schemas/functions/validate_move_tree_moves.sql).
// Changing the shape needs a new migration that replaces that check, not an edit to an existing one.
// movesSchema mirrors that check exactly, so moves the database accepted always load.
const MAX_PLIES_PER_LINE = 600;
const MAX_LINES = 1000;
const MAX_COMMENT_LENGTH = 1000;

const moveNodeSchema: z.ZodType<MoveNode> = z.strictObject({
  san: z.string(),
  // Counts code points, as Postgres's char_length does, not UTF-16 units.
  comment: z
    .string()
    .refine(
      (comment) =>
        [...comment].length >= 1 && [...comment].length <= MAX_COMMENT_LENGTH,
      'A move comment must be 1 to 1000 characters',
    )
    .optional(),
  get children() {
    return z.array(moveNodeSchema);
  },
});

export const movesSchema: z.ZodType<MoveNode[]> = z
  .array(moveNodeSchema)
  .refine(
    (tree) =>
      mapMovesToLineArray(tree).every(
        (line) => line.length <= MAX_PLIES_PER_LINE,
      ),
    'A line can be at most 600 plies',
  )
  .refine(
    (tree) => mapMovesToLineArray(tree).length <= MAX_LINES,
    'Moves can have at most 1000 lines',
  );
