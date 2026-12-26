import { useMutation } from '@tanstack/react-query';
import { supabase } from '../../../../supabase';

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
    // Here, not on the mutate call, so it still runs if the form closes before
    // the save finishes.
    onSuccess: onRenamed,
  });

  return {
    renameMoveTree: mutate,
    pending: isPending,
    error: isError ? "Couldn't rename your move tree, try again" : undefined,
  };
}
