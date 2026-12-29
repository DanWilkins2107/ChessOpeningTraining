import { useEffect } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { readyMadeMoveTree } from '../../../../../../shared/readyMadeMoveTree/readyMadeMoveTree';
import type { ReadyMadeMoveTree } from '../../../../../../shared/readyMadeMoveTrees/readyMadeMoveTrees.constants';
import { SAVED_MOVE_TREES_QUERY_KEY } from '../../../../../../shared/useSavedMoveTrees/useSavedMoveTrees.constants';
import { useUser } from '../../../../../../shared/useUser/useUser';
import { supabase } from '../../../../../../supabase';

async function addPickedMoveTree({
  name,
  side,
  moves,
  startFen,
}: ReadyMadeMoveTree) {
  const { error } = await supabase.rpc('add_picked_move_tree', {
    name,
    side,
    moves,
    start_fen: startFen,
  });
  if (error) throw error;
}

/**
 * Adds the ready-made move tree a new user picked before signing up. The server
 * only ever adds it once. If adding fails, the next load tries again.
 */
export function useAddPickedMoveTree() {
  const queryClient = useQueryClient();
  const { mutate } = useMutation({
    mutationFn: addPickedMoveTree,
    onSuccess: async () => {
      const queryKey = [SAVED_MOVE_TREES_QUERY_KEY];
      // Invalidating doesn't restart a first load, which may have missed the
      // new move tree, so cancel it.
      await queryClient.cancelQueries({ queryKey });
      await queryClient.invalidateQueries({ queryKey });
    },
  });
  const pickedMoveTree = readyMadeMoveTree(
    useUser()?.user_metadata.picked_move_tree_id,
  );

  useEffect(() => {
    if (pickedMoveTree) mutate(pickedMoveTree);
  }, [pickedMoveTree, mutate]);
}
