import type { PostgrestError } from '@supabase/supabase-js';
import { useMutation } from '@tanstack/react-query';
import { supabase } from '../../supabase';
import { createMoveTreeErrorMessage } from './elements/createMoveTreeErrorMessage/createMoveTreeErrorMessage';
import type { MoveNode } from '../MoveNode/MoveNode';
import type { Side } from '../Side/Side';

type NewMoveTree = {
  folderId: string | null;
  name: string;
  side: Side;
  startFen?: string | null;
  moves?: MoveNode[];
};

type CreatedMoveTree = { id: string; name: string };

async function insertMoveTree({
  folderId,
  name,
  side,
  startFen,
  moves,
}: NewMoveTree): Promise<CreatedMoveTree> {
  const { data, error } = await supabase
    .from('move_trees')
    .insert({
      folder_id: folderId,
      name: name.trim(),
      side,
      start_fen: startFen,
      moves,
    })
    .select('id, name')
    .single();
  if (error) throw error;
  return data;
}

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
