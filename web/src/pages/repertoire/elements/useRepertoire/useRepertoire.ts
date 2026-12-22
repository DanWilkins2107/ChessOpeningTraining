import { useSuspenseQuery } from '@tanstack/react-query';
import type { Tables } from '../../../../../../supabase/database.types';
import { useAuthenticatedUser } from '../../../../shared/useAuthenticatedUser/useAuthenticatedUser';
import { Side } from '../../../../shared/Side/Side';
import { supabase } from '../../../../supabase';
import { z } from '../../../../z';
import type { RepertoireFolder } from '../RepertoireFolder/RepertoireFolder';
import type { RepertoireMoveTree } from '../RepertoireMoveTree/RepertoireMoveTree';
import { REPERTOIRE_QUERY_KEY } from './useRepertoire.constants';

// get_repertoire returns jsonb, so the generated types only say `Json`, and
// zod can't build a runtime schema from a TypeScript type. `satisfies` ties
// each schema to its table's generated row instead, so a new, renamed or
// retyped column fails typecheck until it's added here or omitted.
const folderSchema = z.object({
  id: z.string(),
  name: z.string(),
  parent_id: z.string().nullable(),
}) satisfies z.ZodType<
  Omit<Tables<'folders'>, 'created_at' | 'owner_id' | 'position'>
>;

const moveTreeSchema = z.object({
  id: z.string(),
  name: z.string(),
  side: z.enum(Side),
  folder_id: z.string().nullable(),
}) satisfies z.ZodType<
  Omit<Tables<'move_trees'>, 'created_at' | 'moves' | 'owner_id' | 'position'>
>;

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
