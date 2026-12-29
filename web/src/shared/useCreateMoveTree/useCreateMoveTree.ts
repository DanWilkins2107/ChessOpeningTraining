import type { PostgrestError } from '@supabase/supabase-js';
import { useMutation } from '@tanstack/react-query';
import { insertMoveTree } from '../insertMoveTree/insertMoveTree';
import { createMoveTreeErrorMessage } from './elements/createMoveTreeErrorMessage/createMoveTreeErrorMessage';

type NewMoveTree = Parameters<typeof insertMoveTree>[0];
type CreatedMoveTree = Awaited<ReturnType<typeof insertMoveTree>>;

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
