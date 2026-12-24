import type { PostgrestError } from '@supabase/supabase-js';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useRef } from 'react';
import { useAuthenticatedUser } from '../../../../../../../../shared/useAuthenticatedUser/useAuthenticatedUser';
import { supabase } from '../../../../../../../../supabase';
import type { Repertoire } from '../../../../shared/Repertoire/Repertoire';
import type { TreeDrag } from '../../shared/TreeDrag/TreeDrag';
import type { TreeDrop } from '../../shared/TreeDrop/TreeDrop';
import { movedRepertoire } from './elements/movedRepertoire/movedRepertoire';
import { useRepertoire } from '../../../../shared/useRepertoire/useRepertoire';
import { REPERTOIRE_QUERY_KEY } from '../../../../shared/useRepertoire/useRepertoire.constants';

type SavedMove = {
  drag: TreeDrag;
  parentId: string | null;
  position: number;
  previous: Repertoire;
  failureBefore: PostgrestError | null;
};

const mutationKey = ['move-repertoire-item'];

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

// Drops a dragged folder or move tree: the cached repertoire takes the new
// order at once, so rows land without waiting, and goes back if the save fails,
// dropping any moves queued behind it.
// beforeMove runs just before the order changes on screen.
export function useMoveRepertoireItem(beforeMove: () => void) {
  const queryClient = useQueryClient();
  const queryKey = [REPERTOIRE_QUERY_KEY, useAuthenticatedUser().id];
  const { folders, move_trees } = useRepertoire();
  const lastFailure = useRef<PostgrestError | null>(null);
  const { mutate, isError } = useMutation<void, PostgrestError, SavedMove>({
    mutationKey,
    // One at a time: each position counts on the moves before it being saved.
    scope: { id: 'move-repertoire-item' },
    mutationFn: async (move) => {
      // A move queued behind one that failed was placed in an order that never
      // saved, so it fails too.
      const failure = lastFailure.current;
      if (failure !== null && failure !== move.failureBefore) throw failure;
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
    const moved = movedRepertoire(previous, drag, drop);
    if (moved === null) return;
    const failureBefore = lastFailure.current;
    // A refetch already under way would put the old order back.
    await queryClient.cancelQueries({ queryKey });
    beforeMove();
    queryClient.setQueryData(queryKey, moved.repertoire);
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
