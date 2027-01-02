import { useEffect } from 'react';
import type { SetKeptRowIds } from '../SetKeptRowIds/SetKeptRowIds';

export function useKeepRow(
  id: string,
  keep: boolean,
  setKeptRowIds?: SetKeptRowIds,
) {
  useEffect(() => {
    if (!keep || !setKeptRowIds) return;
    setKeptRowIds((rowIds) => [...rowIds, id]);
    return () =>
      setKeptRowIds((rowIds) => rowIds.filter((rowId) => rowId !== id));
  }, [id, keep, setKeptRowIds]);
}
