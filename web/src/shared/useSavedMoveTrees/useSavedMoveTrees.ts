import { useSuspenseQuery } from '@tanstack/react-query';
import type { Tables } from '../../../../supabase/database.types';
import { useAuthenticatedUser } from '../useAuthenticatedUser/useAuthenticatedUser';
import { movesSchema } from '../movesSchema/movesSchema';
import { Side } from '../Side/Side';
import { supabase } from '../../supabase';
import { z } from '../../z';
import type { SavedMoveTrees } from '../SavedMoveTrees/SavedMoveTrees';
import { SAVED_MOVE_TREES_QUERY_KEY } from './useSavedMoveTrees.constants';

// Each row schema matches its table's generated row type exactly, so a new,
// renamed or retyped column fails typecheck until it's added here. The query
// schemas then drop the columns get_repertoire doesn't return. Zod can't
// build a schema from a TypeScript type, and the RPC only returns `Json`.
const folderRowSchema = z.object({
  id: z.string(),
  name: z.string(),
  parent_id: z.string().nullable(),
  owner_id: z.string(),
  position: z.number(),
  created_at: z.string(),
}) satisfies z.ZodType<Tables<'folders'>>;

const moveTreeRowSchema = z.object({
  id: z.string(),
  name: z.string(),
  side: z.enum(Side),
  folder_id: z.string().nullable(),
  moves: movesSchema,
  moves_version: z.number(),
  start_fen: z.string().nullable(),
  train_your_moves: z.boolean(),
  train_opponents_moves: z.boolean(),
  owner_id: z.string(),
  position: z.number(),
  created_at: z.string(),
}) satisfies z.ZodType<Tables<'move_trees'>>;

const folderSchema = folderRowSchema.omit({
  created_at: true,
  owner_id: true,
  position: true,
});

const moveTreeSchema = moveTreeRowSchema.omit({
  created_at: true,
  moves: true,
  moves_version: true,
  owner_id: true,
  position: true,
  start_fen: true,
  train_your_moves: true,
  train_opponents_moves: true,
});

const savedMoveTreesSchema = z.object({
  folders: z.array(folderSchema),
  move_trees: z.array(moveTreeSchema),
});

async function fetchSavedMoveTrees(): Promise<SavedMoveTrees> {
  const { data, error } = await supabase.rpc('get_repertoire');
  if (error) throw error;
  return savedMoveTreesSchema.parse(data);
}

export function useSavedMoveTrees() {
  const userId = useAuthenticatedUser().id;
  const { data, refetch } = useSuspenseQuery({
    queryKey: [SAVED_MOVE_TREES_QUERY_KEY, userId],
    queryFn: fetchSavedMoveTrees,
  });
  return { ...data, refetch };
}
