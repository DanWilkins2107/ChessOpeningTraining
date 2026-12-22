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
// each schema to its table's generated row instead, so a renamed or retyped
// column fails typecheck.
const folderSchema = z.object({
  id: z.string(),
  name: z.string(),
  parent_id: z.string().nullable(),
}) satisfies z.ZodType<Pick<Tables<'folders'>, 'id' | 'name' | 'parent_id'>>;

const moveTreeSchema = z.object({
  id: z.string(),
  name: z.string(),
  side: z.enum(Side),
  folder_id: z.string().nullable(),
}) satisfies z.ZodType<
  Pick<Tables<'move_trees'>, 'id' | 'name' | 'side' | 'folder_id'>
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
