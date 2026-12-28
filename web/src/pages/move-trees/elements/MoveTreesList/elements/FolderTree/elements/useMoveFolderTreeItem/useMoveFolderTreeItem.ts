import type { PostgrestError } from '@supabase/supabase-js';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useRef } from 'react';
import { useAuthenticatedUser } from '../../../../../../../../shared/useAuthenticatedUser/useAuthenticatedUser';
import { supabase } from '../../../../../../../../supabase';
import type { SavedMoveTrees } from '../../../../../../../../shared/SavedMoveTrees/SavedMoveTrees';
import type { TreeDrag } from '../../shared/TreeDrag/TreeDrag';
import type { TreeDrop } from '../../shared/TreeDrop/TreeDrop';
import { rearrangedMoveTrees } from './elements/rearrangedMoveTrees/rearrangedMoveTrees';
import { useSavedMoveTrees } from '../../../../../../../../shared/useSavedMoveTrees/useSavedMoveTrees';
import { SAVED_MOVE_TREES_QUERY_KEY } from '../../../../../../../../shared/useSavedMoveTrees/useSavedMoveTrees.constants';
import { MOVE_FOLDER_TREE_ITEM } from './useMoveFolderTreeItem.constants';

type SavedMove = {
  drag: TreeDrag;
  parentId: string | null;
  position: number;
  previous: SavedMoveTrees;
  failureBefore: PostgrestError | null;
};

const mutationKey = [MOVE_FOLDER_TREE_ITEM];

async function saveMove({ drag, parentId, position }: SavedMove) {
  // as-reason: null means the top level, but the generated types never mark a
  // function's arguments nullable.
  const parent = parentId as string;
  const { error } =
    drag.kind === 'folder'
      ? await supabase.rpc('move_folder', {
          id: drag.id,
          parent_id: parent,
          position,
        })
      : await supabase.rpc('move_move_tree', {
          id: drag.id,
          folder_id: parent,
          position,
        });
  if (error) throw error;
}

export function useMoveFolderTreeItem(beforeMove: () => void) {
  const queryClient = useQueryClient();
  const queryKey = [SAVED_MOVE_TREES_QUERY_KEY, useAuthenticatedUser().id];
  const { folders, move_trees } = useSavedMoveTrees();
  const lastFailure = useRef<PostgrestError | null>(null);
  const { mutate, isError } = useMutation<void, PostgrestError, SavedMove>({
    mutationKey,
    // One at a time: each position counts on the moves before it being saved.
    scope: { id: MOVE_FOLDER_TREE_ITEM },
    mutationFn: async (move) => {
      // A move queued behind one that failed was placed in an order that never
      // saved, so it fails too.
      const failure = lastFailure.current;
      if (failure !== move.failureBefore) throw failure;
      await saveMove(move);
    },
    onError: (error, { previous }) => {
      // The first failure already put the order back for those behind it.
      if (error === lastFailure.current) return;
      lastFailure.current = error;
      queryClient.setQueryData(queryKey, previous);
    },
    // Refetching while a later move is still saving would undo it on screen.
    onSettled: () =>
      queryClient.isMutating({ mutationKey }) === 1 &&
      queryClient.invalidateQueries({ queryKey }),
  });

  async function move(drag: TreeDrag, drop: TreeDrop) {
    const previous = { folders, move_trees };
    const moved = rearrangedMoveTrees(previous, drag, drop);
    if (moved === null) return;
    const failureBefore = lastFailure.current;
    // A refetch already under way would put the old order back.
    await queryClient.cancelQueries({ queryKey });
    beforeMove();
    queryClient.setQueryData(queryKey, moved.savedMoveTrees);
    mutate({
      drag,
      parentId: moved.parentId,
      position: moved.position,
      previous,
      failureBefore,
    });
  }

  return {
    move,
    error: isError ? "Couldn't save the new order, try again" : undefined,
  };
}
