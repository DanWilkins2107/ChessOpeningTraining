import { useState } from 'react';
import type { NamedItem } from '../NamedItem/NamedItem';

type NamingRow = {
  naming?: NamedItem;
  modal?: boolean;
  closed?: NamedItem;
  opening: number;
};

// Keep in sync with web/src/shared/Modal/Modal.css
const isSmallScreen = () => matchMedia('(width <= 600px)').matches;

export function useNamingRow() {
  const [{ naming, modal, closed, opening }, setRow] = useState<NamingRow>({
    opening: 0,
  });

  return {
    naming,
    itemInRow: modal ? undefined : naming,
    itemInModal: modal ? naming : undefined,
    closed,
    toggle: (item: NamedItem) =>
      setRow((row) =>
        row.naming === item
          ? { ...row, naming: undefined, closed: item }
          : {
              naming: item,
              modal: item === 'moveTree' || isSmallScreen(),
              // Stryker disable next-line ArithmeticOperator: each opening only has to differ from the last.
              opening: row.opening + 1,
            },
      ),
    close: () =>
      setRow((row) =>
        row.opening === opening && row.naming
          ? { ...row, naming: undefined, closed: row.naming }
          : row,
      ),
  };
}
