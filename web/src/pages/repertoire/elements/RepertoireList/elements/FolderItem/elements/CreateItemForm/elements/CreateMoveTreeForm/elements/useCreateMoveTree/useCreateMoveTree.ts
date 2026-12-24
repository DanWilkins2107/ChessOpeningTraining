import type { PostgrestError } from '@supabase/supabase-js';
import { useMutation } from '@tanstack/react-query';
import { supabase } from '../../../../../../../../../../../../supabase';
import { createMoveTreeErrorMessage } from './elements/createMoveTreeErrorMessage/createMoveTreeErrorMessage';
import type { Side } from '../../../../../../../../../../../../shared/Side/Side';

type NewMoveTree = {
  folderId: string | null;
  name: string;
  side: Side;
};

async function insertMoveTree({ folderId, name, side }: NewMoveTree) {
  const { error } = await supabase
    .from('move_trees')
    .insert({ folder_id: folderId, name: name.trim(), side });
  if (error) throw error;
}

// onCreated belongs to the mutation, not the mutate call, so it still runs if
// the form closes before the save finishes.
export function useCreateMoveTree(onCreated: () => void | Promise<void>) {
  const { mutate, isPending, error } = useMutation<
    void,
    PostgrestError,
    NewMoveTree
  >({ mutationFn: insertMoveTree, onSuccess: onCreated });

  return {
    createMoveTree: mutate,
    pending: isPending,
    error: error ? createMoveTreeErrorMessage(error) : undefined,
  };
}
