import { z } from '../../z';
import { mapMovesToLineArray } from '../mapMovesToLineArray/mapMovesToLineArray';
import { maxCommentLength } from '../maxCommentLength/maxCommentLength';
import type { MoveNode } from '../MoveNode/MoveNode';

const MAX_PLIES_PER_LINE = 600;
const MAX_LINES = 1000;

const moveNodeSchema: z.ZodType<MoveNode> = z.strictObject({
  san: z.string(),
  // Counts code points, as Postgres's char_length does, not UTF-16 units.
  comment: z
    .string()
    .refine(
      (comment) =>
        [...comment].length >= 1 && [...comment].length <= maxCommentLength,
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
