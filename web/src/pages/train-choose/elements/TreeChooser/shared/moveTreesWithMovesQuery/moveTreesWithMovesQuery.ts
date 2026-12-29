import { queryOptions } from '@tanstack/react-query';
import type { ChosenMoveTree } from '../../../../../../shared/ChosenMoveTree/ChosenMoveTree';
import { movesSchema } from '../../../../../../shared/movesSchema/movesSchema';
import { Side } from '../../../../../../shared/Side/Side';
import { supabase } from '../../../../../../supabase';
import { z } from '../../../../../../z';
import { MOVE_TREES_WITH_MOVES_QUERY_KEY } from './moveTreesWithMovesQuery.constants';

const moveTreesSchema = z.array(
  z.object({
    id: z.string(),
    side: z.enum(Side),
    moves: movesSchema,
    startFen: z.string().nullable(),
  }),
);

// Not get_move_trees, which leaves out the start FEN the moves are played from.
async function fetchMoveTrees(): Promise<ChosenMoveTree[]> {
  const { data, error } = await supabase
    .from('move_trees')
    .select('id, side, moves, startFen:start_fen');
  if (error) throw error;
  return moveTreesSchema.parse(data);
}

export const moveTreesWithMovesQuery = (userId: string) =>
  queryOptions({
    queryKey: [MOVE_TREES_WITH_MOVES_QUERY_KEY, userId],
    queryFn: fetchMoveTrees,
  });
