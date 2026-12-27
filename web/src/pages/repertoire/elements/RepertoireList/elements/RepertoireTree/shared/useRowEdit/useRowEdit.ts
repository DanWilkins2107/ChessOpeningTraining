import { useState } from 'react';
import type { RowEdit } from '../RowEdit/RowEdit';

type RowEditState = { editing?: RowEdit; editJustClosed: boolean };

export function useRowEdit() {
  const [{ editing, editJustClosed }, setState] = useState<RowEditState>({
    editJustClosed: false,
  });

  return {
    editing,
    // Until a naming row next opens or closes.
    editJustClosed,
    startEdit: (editing: RowEdit) =>
      setState({ editing, editJustClosed: false }),
    closeEdit: () => setState({ editJustClosed: true }),
    forgetClosedEdit: () =>
      setState(({ editing }) => ({ editing, editJustClosed: false })),
  };
}
