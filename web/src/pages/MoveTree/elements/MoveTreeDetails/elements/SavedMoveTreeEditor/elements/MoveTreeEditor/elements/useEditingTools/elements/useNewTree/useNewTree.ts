import { useState } from 'react';
import { deleteCurrentMove } from '../../../../shared/deleteCurrentMove/deleteCurrentMove';
import type { EditNow } from '../../../../shared/EditNow/EditNow';
import type { EditorState } from '../../../../shared/EditorState/EditorState';
import type { NewTreeDialogControls } from '../../../../shared/NewTreeDialogControls/NewTreeDialogControls';

export function useNewTree(state: EditorState, editNow: EditNow) {
  const [open, setOpen] = useState(false);

  const newTreeDialog: NewTreeDialogControls = {
    open,
    onOpenChange: setOpen,
    onRemoveFromLastMoveOf: (lines) =>
      editNow((current) =>
        lines.reduce(
          (edited, path) =>
            deleteCurrentMove({ ...edited, path, ply: path.length }),
          current,
        ),
      ),
  };
  // Removing the line can empty the tree, and the dialog has to stay open.
  return { newTreeDialog, showMoves: state.tree.length > 0 || open };
}
