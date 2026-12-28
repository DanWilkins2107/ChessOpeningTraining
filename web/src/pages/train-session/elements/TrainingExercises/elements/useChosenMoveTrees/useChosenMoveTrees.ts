import { useSuspenseQuery } from '@tanstack/react-query';
import { useLocation } from 'react-router-dom';
import type { ChosenMoveTree } from '../../../../../../shared/ChosenMoveTree/ChosenMoveTree';
import type { ChosenMoveTreesState } from '../../../../../../shared/ChosenMoveTreesState/ChosenMoveTreesState';
import { movesSchema } from '../../../../../../shared/movesSchema/movesSchema';
import { Side } from '../../../../../../shared/Side/Side';
import { useAuthenticatedUser } from '../../../../../../shared/useAuthenticatedUser/useAuthenticatedUser';
import { supabase } from '../../../../../../supabase';
import { z } from '../../../../../../z';
import { CHOSEN_MOVE_TREES_QUERY_KEY } from './useChosenMoveTrees.constants';

const chosenMoveTreesSchema = z.array(
  z.object({ id: z.string(), side: z.enum(Side), moves: movesSchema }),
);

const chosenMoveTreesStateSchema: z.ZodType<ChosenMoveTreesState> = z.object({
  chosenMoveTreeIds: z.array(z.string()),
});

async function fetchMoveTrees(ids: string[]): Promise<ChosenMoveTree[]> {
  const { data, error } = await supabase.rpc('get_move_trees', { ids });
  if (error) throw error;
  return chosenMoveTreesSchema.parse(data);
}

// The move trees named in the router state, or every one the user has when it
// names none. Ids that match none of the user's trees, e.g. a deleted one, are
// left out.
export function useChosenMoveTrees(): ChosenMoveTree[] {
  const userId = useAuthenticatedUser().id;
  const state = chosenMoveTreesStateSchema.safeParse(useLocation().state);
  const ids = state.data?.chosenMoveTreeIds ?? [];
  return useSuspenseQuery({
    queryKey: [CHOSEN_MOVE_TREES_QUERY_KEY, userId, ids],
    queryFn: () => fetchMoveTrees(ids),
    // The trees stay as they were when the session opened, and each session
    // loads them afresh.
    staleTime: Infinity,
    gcTime: 0,
  }).data;
}
