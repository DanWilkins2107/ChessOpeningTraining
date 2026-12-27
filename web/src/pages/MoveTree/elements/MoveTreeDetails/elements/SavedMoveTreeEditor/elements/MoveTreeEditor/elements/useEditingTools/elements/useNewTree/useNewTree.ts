import { useState } from 'react';
import { deleteCurrentMove } from '../../../../shared/deleteCurrentMove/deleteCurrentMove';
import type { EditorState } from '../../../../shared/EditorState/EditorState';
import type { NewTree } from '../../../../shared/NewTree/NewTree';
import type { SetEditorState } from '../../../../shared/SetEditorState/SetEditorState';

export function useNewTree(
  state: EditorState,
  setState: SetEditorState,
  saveNow: () => Promise<boolean>,
) {
  const [open, setOpen] = useState(false);

  const removeLine = (path: string[]) => {
    setState((current) =>
      deleteCurrentMove({ ...current, path, ply: path.length }),
    );
    return saveNow();
  };

  const newTree: NewTree = {
    open,
    onOpenChange: setOpen,
    onRemoveLine: removeLine,
  };
  // Removing the line can empty the tree, and the dialog has to stay open.
  return { newTree, showMoves: state.tree.length > 0 || open };
}
