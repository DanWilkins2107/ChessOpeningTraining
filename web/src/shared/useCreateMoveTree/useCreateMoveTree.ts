import type { PostgrestError } from '@supabase/supabase-js';
import { useMutation } from '@tanstack/react-query';
import { createMoveTreeErrorMessage } from './elements/createMoveTreeErrorMessage/createMoveTreeErrorMessage';
import { insertMoveTree } from './elements/insertMoveTree/insertMoveTree';
import type { CreatedMoveTree } from './shared/CreatedMoveTree/CreatedMoveTree';
import type { NewMoveTree } from './shared/NewMoveTree/NewMoveTree';

export function useCreateMoveTree(
  onCreated: (created: CreatedMoveTree) => void | Promise<void>,
) {
  // onCreated belongs to the mutation, not the mutate call, so it still runs if
  // the form closes before the save finishes.
  const { mutate, isPending, error } = useMutation<
    CreatedMoveTree,
    PostgrestError,
    NewMoveTree
  >({ mutationFn: insertMoveTree, onSuccess: onCreated });

  return {
    createMoveTree: mutate,
    pending: isPending,
    error: error ? createMoveTreeErrorMessage(error) : undefined,
  };
}
