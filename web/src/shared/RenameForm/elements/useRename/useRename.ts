import { supabase } from '../../../../supabase';
import { useSave } from '../../../useSave/useSave';

export function useRename(
  table: 'folders' | 'move_trees',
  id: string,
  errorMessage: string,
  onRenamed: () => Promise<unknown>,
) {
  const { save, pending, error } = useSave({
    request: (name: string) =>
      supabase.from(table).update({ name }).eq('id', id),
    onSaved: onRenamed,
    errorMessage: () => errorMessage,
  });

  return { rename: save, pending, error };
}
