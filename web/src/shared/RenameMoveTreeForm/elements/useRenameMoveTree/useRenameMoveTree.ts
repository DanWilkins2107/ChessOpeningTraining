import { useMutation } from '@tanstack/react-query';
import { supabase } from '../../../../supabase';

// onRenamed belongs to the mutation, not the mutate call, so it still runs if
// the form closes before the save finishes.
export function useRenameMoveTree(
  id: string,
  onRenamed: () => Promise<unknown>,
) {
  const { mutate, isPending, isError } = useMutation({
    mutationFn: async (name: string) => {
      const { error } = await supabase
        .from('move_trees')
        .update({ name })
        .eq('id', id);
      if (error) throw error;
    },
    onSuccess: onRenamed,
  });

  return {
    renameMoveTree: mutate,
    pending: isPending,
    error: isError ? "Couldn't rename your move tree, try again" : undefined,
  };
}
