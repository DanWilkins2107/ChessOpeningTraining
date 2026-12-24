import { useState } from 'react';
import type { NamedItem } from '../NamedItem/NamedItem';

type NamingRow = { naming?: NamedItem; closed?: NamedItem };

export function useNamingRow() {
  const [{ naming, closed }, setRow] = useState<NamingRow>({});

  return {
    naming,
    closed,
    toggle: (item: NamedItem) =>
      setRow((row) =>
        row.naming === item ? { closed: item } : { naming: item },
      ),
    // A save can finish after the user has moved on to the other row, so this
    // only closes the row it was asked to.
    close: (item: NamedItem) =>
      setRow((row) => (row.naming === item ? { closed: item } : row)),
  };
}
