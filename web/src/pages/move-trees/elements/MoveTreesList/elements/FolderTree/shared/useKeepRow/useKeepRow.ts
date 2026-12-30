import { useEffect } from 'react';
import type { SetKeptRowIds } from '../SetKeptRowIds/SetKeptRowIds';

// Keep the path to an open folder or an unfinished edit mounted when an
// ancestor closes. Siblings can unmount without losing the draft.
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
