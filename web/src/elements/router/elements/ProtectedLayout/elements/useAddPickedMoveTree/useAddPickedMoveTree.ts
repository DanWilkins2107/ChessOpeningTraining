import { useEffect } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { readyMadeMoveTree } from '../../../../../../shared/readyMadeMoveTree/readyMadeMoveTree';
import { useUser } from '../../../../../../shared/useUser/useUser';
import { addPickedMoveTree } from './elements/addPickedMoveTree/addPickedMoveTree';

/**
 * Adds the ready-made move tree a new user picked before signing up. If that
 * fails, the pick stays on their account and the next load tries again.
 */
export function useAddPickedMoveTree() {
  const queryClient = useQueryClient();
  const { mutate } = useMutation({
    mutationFn: addPickedMoveTree,
    onSuccess: () => queryClient.invalidateQueries(),
  });
  const pickedMoveTree = readyMadeMoveTree(
    useUser()?.user_metadata.picked_move_tree_id,
  );

  useEffect(() => {
    if (pickedMoveTree) mutate();
  }, [pickedMoveTree, mutate]);
}
