import { useEffect } from 'react';
import type { Dispatch, SetStateAction } from 'react';

export type KeepRows = Dispatch<SetStateAction<string[]>>;

// Keep the path to an open folder or an unfinished edit mounted when an
// ancestor closes. Siblings can unmount without losing the draft.
export function useKeepRow(id: string, keep: boolean, keepRows?: KeepRows) {
  useEffect(() => {
    if (!keep || !keepRows) return;
    keepRows((rows) => [...rows, id]);
    return () => keepRows((rows) => rows.filter((row) => row !== id));
  }, [id, keep, keepRows]);
}
