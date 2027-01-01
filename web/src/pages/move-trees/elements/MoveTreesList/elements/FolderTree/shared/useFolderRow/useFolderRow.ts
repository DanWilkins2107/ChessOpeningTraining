import { useCallback, useContext } from 'react';
import { FolderRowsContext } from '../FolderRowsContext/FolderRowsContext';
import type { FolderRowState } from '../FolderRowState/FolderRowState';
import { useRowEdit } from '../../../../../../../../shared/useRowEdit/useRowEdit';

export function useFolderRow(id: string) {
  const { rows, setRows, kept } = useContext(FolderRowsContext)!;
  const row = rows[id] ?? {};
  const update = useCallback(
    (change: (row: FolderRowState) => FolderRowState) => {
      setRows((rows) => ({ ...rows, [id]: change(rows[id] ?? {}) }));
    },
    [id, setRows],
  );
  const setExpanded = useCallback(
    (expanded: boolean) => update((row) => ({ ...row, expanded })),
    [update],
  );
  const edit = useRowEdit({
    editing: row.editing,
    setEditing: (editing) => update((row) => ({ ...row, editing })),
  });
  return {
    kept,
    expanded: !!row.expanded,
    setExpanded,
    edit,
    form: row.form,
    setForm: (
      change: (form?: FolderRowState['form']) => FolderRowState['form'],
    ) => update((row) => ({ ...row, form: change(row.form) })),
  };
}
