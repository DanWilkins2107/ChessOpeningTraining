import type { Tables } from '../../../../../../../../../../supabase/database.types';
import { z } from '../../../../../../../../z';

export const folderSchema = (
  z.object({
    id: z.string(),
    name: z.string(),
    parent_id: z.string().nullable(),
    owner_id: z.string(),
    position: z.number(),
    created_at: z.string(),
  }) satisfies z.ZodType<Tables<'folders'>>
).omit({
  created_at: true,
  owner_id: true,
  position: true,
});
