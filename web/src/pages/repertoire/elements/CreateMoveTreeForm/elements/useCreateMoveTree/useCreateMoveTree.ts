// fallow-ignore-file unused-file -- 488521b4 2027-01-29 landed ahead of the create move tree form (ab21e123), its first consumer.
import type { PostgrestError } from '@supabase/supabase-js';
import { useMutation } from '@tanstack/react-query';
import { supabase } from '../../../../../../supabase';
import { createMoveTreeErrorMessage } from './elements/createMoveTreeErrorMessage/createMoveTreeErrorMessage';
import type { Side } from '../../../../../../shared/Side/Side';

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

export function useCreateMoveTree() {
  const { mutate, isPending, error } = useMutation<
    void,
    PostgrestError,
    NewMoveTree
  >({ mutationFn: insertMoveTree });

  return {
    createMoveTree: mutate,
    pending: isPending,
    error: error ? createMoveTreeErrorMessage(error) : undefined,
  };
}
