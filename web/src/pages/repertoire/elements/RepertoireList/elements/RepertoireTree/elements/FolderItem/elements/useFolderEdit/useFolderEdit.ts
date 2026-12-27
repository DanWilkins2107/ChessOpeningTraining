import { useState } from 'react';
import type { FolderEdit } from '../../shared/FolderEdit/FolderEdit';

type FolderEditState = { editing?: FolderEdit; editJustClosed: boolean };

export function useFolderEdit() {
  const [{ editing, editJustClosed }, setState] = useState<FolderEditState>({
    editJustClosed: false,
  });

  return {
    editing,
    // Until a naming row next opens or closes.
    editJustClosed,
    startEdit: (editing: FolderEdit) =>
      setState({ editing, editJustClosed: false }),
    closeEdit: () => setState({ editJustClosed: true }),
    forgetClosedEdit: () =>
      setState(({ editing }) => ({ editing, editJustClosed: false })),
  };
}
