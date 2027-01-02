import type { Tables } from '../../../../../../../../../../supabase/database.types';
import { z } from '../../../../../../../../z';
import { movesSchema } from '../../../../../../../movesSchema/movesSchema';
import { Side } from '../../../../../../../Side/Side';

export const moveTreeSummarySchema = (
  z.object({
    id: z.string(),
    name: z.string(),
    side: z.enum(Side),
    folder_id: z.string().nullable(),
    moves: movesSchema,
    moves_version: z.number(),
    start_fen: z.string().nullable(),
    owner_id: z.string(),
    position: z.number(),
    created_at: z.string(),
  }) satisfies z.ZodType<Tables<'move_trees'>>
).omit({
  created_at: true,
  moves: true,
  moves_version: true,
  owner_id: true,
  position: true,
  start_fen: true,
});
