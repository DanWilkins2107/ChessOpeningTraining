import { useSuspenseQuery } from '@tanstack/react-query';
import type { Tables } from '../../../../../../../../supabase/database.types';
import { useAuthenticatedUser } from '../../../../../../shared/useAuthenticatedUser/useAuthenticatedUser';
import { movesSchema } from '../../../../../../shared/movesSchema/movesSchema';
import { Side } from '../../../../../../shared/Side/Side';
import { supabase } from '../../../../../../supabase';
import { z } from '../../../../../../z';
import type { RepertoireFolder } from '../../shared/RepertoireFolder/RepertoireFolder';
import type { RepertoireMoveTree } from '../../shared/RepertoireMoveTree/RepertoireMoveTree';
import { REPERTOIRE_QUERY_KEY } from './useRepertoire.constants';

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
  owner_id: true,
  position: true,
});

const repertoireSchema = z.object({
  folders: z.array(folderSchema),
  move_trees: z.array(moveTreeSchema),
});

type Repertoire = {
  folders: RepertoireFolder[];
  move_trees: RepertoireMoveTree[];
};

async function fetchRepertoire(): Promise<Repertoire> {
  const { data, error } = await supabase.rpc('get_repertoire');
  if (error) throw error;
  return repertoireSchema.parse(data);
}

export function useRepertoire() {
  const userId = useAuthenticatedUser().id;
  const { data, refetch } = useSuspenseQuery({
    queryKey: [REPERTOIRE_QUERY_KEY, userId],
    queryFn: fetchRepertoire,
  });
  return { ...data, refetch };
}
