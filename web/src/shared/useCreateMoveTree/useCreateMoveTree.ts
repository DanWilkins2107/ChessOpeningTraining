import { supabase } from '../../supabase';
import { useSave } from '../useSave/useSave';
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

function insertMoveTree({
  folderId,
  name,
  side,
  startFen,
  moves,
}: NewMoveTree) {
  return supabase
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
}

export function useCreateMoveTree(
  onCreated: (created: CreatedMoveTree) => void | Promise<void>,
) {
  const { save, pending, error } = useSave({
    request: insertMoveTree,
    onSaved: onCreated,
    errorMessage: createMoveTreeErrorMessage,
  });

  return { createMoveTree: save, pending, error };
}
