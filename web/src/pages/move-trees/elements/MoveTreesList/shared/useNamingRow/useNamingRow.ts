import { useState } from 'react';
import type { NamedItem } from '../NamedItem/NamedItem';

type NamingRow = { naming?: NamedItem; closed?: NamedItem; opening: number };

export function useNamingRow() {
  const [{ naming, closed, opening }, setRow] = useState<NamingRow>({
    opening: 0,
  });

  return {
    naming,
    closed,
    toggle: (item: NamedItem) =>
      setRow((row) =>
        row.naming === item
          ? { closed: item, opening: row.opening }
          : // Stryker disable next-line ArithmeticOperator: each opening only has to differ from the last.
            { naming: item, opening: row.opening + 1 },
      ),
    // A save can finish after its row was closed and another opened, even one
    // of the same type, so this only closes the opening it was rendered with.
    close: () =>
      setRow((row) =>
        row.opening === opening && row.naming
          ? { closed: row.naming, opening }
          : row,
      ),
  };
}
