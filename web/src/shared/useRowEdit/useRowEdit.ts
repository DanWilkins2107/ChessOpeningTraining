import { useState } from 'react';
import type { RowEdit } from '../RowEdit/RowEdit';

export function useRowEdit(controlled?: {
  editing?: RowEdit;
  setEditing: (editing?: RowEdit) => void;
}) {
  const [local, setLocal] = useState<RowEdit>();
  const [editJustClosed, setEditJustClosed] = useState(false);
  const { editing, setEditing } = controlled ?? {
    editing: local,
    setEditing: setLocal,
  };

  return {
    editing,
    // Until a naming row next opens or closes.
    editJustClosed,
    startEdit(edit: RowEdit) {
      setEditing(edit);
      setEditJustClosed(false);
    },
    closeEdit() {
      setEditing(undefined);
      setEditJustClosed(true);
    },
    forgetClosedEdit: () => setEditJustClosed(false),
  };
}
