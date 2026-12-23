import { useEffect, useRef, useState } from 'react';

type Row = 'moveTree' | 'folder';

type NamingRowState = {
  naming: Row | null;
  closed: Row | null;
};

// Which naming row is open, at most one at a time. `closed` is the row that was
// just closed, whose opener takes focus back.
export function useNamingRow() {
  const [{ naming, closed }, setState] = useState<NamingRowState>({
    naming: null,
    closed: null,
  });
  const moveTreeOpener = useRef<HTMLButtonElement>(null);
  const folderOpener = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (closed === 'moveTree') moveTreeOpener.current?.focus();
    if (closed === 'folder') folderOpener.current?.focus();
  }, [closed]);

  return {
    naming,
    closed,
    moveTreeOpener,
    folderOpener,
    toggle: (row: Row) =>
      setState((state) => ({
        naming: state.naming === row ? null : row,
        closed: null,
      })),
    // Does nothing if another row has opened since.
    close: (row: Row) =>
      setState((state) =>
        state.naming === row ? { naming: null, closed: row } : state,
      ),
  };
}
