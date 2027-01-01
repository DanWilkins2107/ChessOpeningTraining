import { useCallback, useContext } from 'react';
import { FolderRowsContext } from '../FolderRowsContext/FolderRowsContext';
import type { FolderRowState } from '../FolderRowState/FolderRowState';
import { useRowEdit } from '../../../../../../../../shared/useRowEdit/useRowEdit';

export function useFolderRow(id: string) {
  const { rowStates, setRowStates, keptIds } = useContext(FolderRowsContext)!;
  const row = rowStates[id] ?? {};
  const update = useCallback(
    (change: (row: FolderRowState) => FolderRowState) => {
      setRowStates((rowStates) => ({
        ...rowStates,
        [id]: change(rowStates[id] ?? {}),
      }));
    },
    [id, setRowStates],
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
    keptIds,
    expanded: !!row.expanded,
    setExpanded,
    edit,
    namingForm: row.namingForm,
    setNamingForm: (
      change: (
        namingForm?: FolderRowState['namingForm'],
      ) => FolderRowState['namingForm'],
    ) => update((row) => ({ ...row, namingForm: change(row.namingForm) })),
  };
}
