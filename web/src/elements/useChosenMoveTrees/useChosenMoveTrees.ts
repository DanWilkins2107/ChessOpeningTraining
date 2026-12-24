// fallow-ignore-file unused-file -- aaf71c83 2027-01-29 landed ahead of the training session (aaf71c83), its first consumer.
import { useSuspenseQuery } from '@tanstack/react-query';
import { useSearchParams } from 'react-router-dom';
import type { ChosenMoveTree } from '../../shared/ChosenMoveTree/ChosenMoveTree';
import { movesSchema } from '../../shared/movesSchema/movesSchema';
import { Side } from '../../shared/Side/Side';
import { useAuthenticatedUser } from '../../shared/useAuthenticatedUser/useAuthenticatedUser';
import { supabase } from '../../supabase';
import { z } from '../../z';
import {
  CHOSEN_MOVE_TREE_PARAM,
  CHOSEN_MOVE_TREES_QUERY_KEY,
} from './useChosenMoveTrees.constants';

const chosenMoveTreesSchema = z.array(
  z.object({ id: z.string(), side: z.enum(Side), moves: movesSchema }),
);

async function fetchChosenMoveTrees(ids: string[]): Promise<ChosenMoveTree[]> {
  const query = supabase.from('move_trees').select('id, side, moves');
  const { data, error } = await (ids.length === 0
    ? query
    : query.in('id', ids.filter(isUuid)));
  if (error) throw error;
  return chosenMoveTreesSchema.parse(data);
}

// Postgres fails the whole request on an id that isn't a UUID.
const isUuid = (id: string) => z.uuid().safeParse(id).success;

// The move trees named in the URL, or every one the user has when it names none.
// Ids that match none of the user's trees, e.g. a deleted one, are left out.
export function useChosenMoveTrees(): ChosenMoveTree[] {
  const userId = useAuthenticatedUser().id;
  const [searchParams] = useSearchParams();
  const ids = searchParams.getAll(CHOSEN_MOVE_TREE_PARAM);
  return useSuspenseQuery({
    queryKey: [CHOSEN_MOVE_TREES_QUERY_KEY, userId, ids],
    queryFn: () => fetchChosenMoveTrees(ids),
  }).data;
}
