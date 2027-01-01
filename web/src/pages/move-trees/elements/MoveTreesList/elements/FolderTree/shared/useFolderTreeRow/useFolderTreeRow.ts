import { useCallback, useContext } from 'react';
import { FolderTreeRowsContext } from '../FolderTreeRowsContext/FolderTreeRowsContext';
import type { FolderTreeRowState } from '../FolderTreeRowState/FolderTreeRowState';
import { useRowEdit } from '../../../../../../../../shared/useRowEdit/useRowEdit';

export function useFolderTreeRow(id: string) {
  const { rowStates, setRowStates, keptIds } = useContext(
    FolderTreeRowsContext,
  )!;
  const row = rowStates[id] ?? {};
  const update = useCallback(
    (change: (row: FolderTreeRowState) => FolderTreeRowState) => {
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
        namingForm?: FolderTreeRowState['namingForm'],
      ) => FolderTreeRowState['namingForm'],
    ) => update((row) => ({ ...row, namingForm: change(row.namingForm) })),
  };
}
