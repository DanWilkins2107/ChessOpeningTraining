import { useSuspenseQuery } from '@tanstack/react-query';
import { useAuthenticatedUser } from '../../../../shared/useAuthenticatedUser/useAuthenticatedUser';
import { Side } from '../../../../shared/Side/Side';
import { supabase } from '../../../../supabase';
import { z } from '../../../../z';
import type { RepertoireFolder } from '../RepertoireFolder/RepertoireFolder';
import type { RepertoireMoveTree } from '../RepertoireMoveTree/RepertoireMoveTree';
import { REPERTOIRE_QUERY_KEY } from './useRepertoire.constants';

const repertoireSchema = z.object({
  folders: z.array(
    z.object({
      id: z.string(),
      name: z.string(),
      parent_id: z.string().nullable(),
    }),
  ),
  move_trees: z.array(
    z.object({
      id: z.string(),
      name: z.string(),
      side: z.enum(Side),
      folder_id: z.string().nullable(),
    }),
  ),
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
