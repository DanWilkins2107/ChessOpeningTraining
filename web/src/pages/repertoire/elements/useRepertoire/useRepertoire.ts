import { useSuspenseQuery } from '@tanstack/react-query';
import { useAuthenticatedUser } from '../../../../shared/useAuthenticatedUser/useAuthenticatedUser';
import { supabase } from '../../../../supabase';
import type { RepertoireFolder } from '../RepertoireFolder/RepertoireFolder';
import type { RepertoireMoveTree } from '../RepertoireMoveTree/RepertoireMoveTree';
import { REPERTOIRE_QUERY_KEY } from './useRepertoire.constants';

type Repertoire = {
  folders: RepertoireFolder[];
  move_trees: RepertoireMoveTree[];
};

async function fetchRepertoire() {
  const { data, error } = await supabase.rpc('get_repertoire');
  if (error) throw error;
  // as-reason: get_repertoire builds this shape in SQL, and the generated
  // types only say it returns Json.
  return data as Repertoire;
}

export function useRepertoire() {
  const userId = useAuthenticatedUser().id;
  const { data, refetch } = useSuspenseQuery({
    queryKey: [REPERTOIRE_QUERY_KEY, userId],
    queryFn: fetchRepertoire,
  });
  return { ...data, refetch };
}
