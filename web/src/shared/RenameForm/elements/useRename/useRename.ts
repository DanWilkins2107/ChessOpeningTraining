import { useMutation } from '@tanstack/react-query';
import { supabase } from '../../../../supabase';

export function useRename(
  table: 'folders' | 'move_trees',
  id: string,
  onRenamed: () => Promise<unknown>,
) {
  const { mutate, isPending, isError } = useMutation({
    mutationFn: async (name: string) => {
      const { error } = await supabase
        .from(table)
        .update({ name })
        .eq('id', id);
      if (error) throw error;
    },
    // Here, not on the mutate call, so it still runs if the form closes before
    // the save finishes.
    onSuccess: onRenamed,
  });

  return { rename: mutate, pending: isPending, failed: isError };
}
