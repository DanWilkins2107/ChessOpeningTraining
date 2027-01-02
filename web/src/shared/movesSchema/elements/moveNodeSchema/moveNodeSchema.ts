import { z } from '../../../../z';
import { maxCommentLength } from '../../../maxCommentLength/maxCommentLength';
import type { MoveNode } from '../../../MoveNode/MoveNode';

export const moveNodeSchema: z.ZodType<MoveNode> = z.strictObject({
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
