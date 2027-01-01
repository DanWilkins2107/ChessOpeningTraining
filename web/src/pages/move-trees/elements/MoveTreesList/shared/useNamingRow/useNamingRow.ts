import { useState } from 'react';
import type { NamedItem } from '../NamedItem/NamedItem';

type NamingRow = {
  naming?: NamedItem;
  modal?: boolean;
  closed?: NamedItem;
  opening: number;
};

// The width at which Modal becomes a bottom sheet.
const isSmallScreen = () => matchMedia('(width <= 600px)').matches;

export function useNamingRow() {
  const [{ naming, modal, closed, opening }, setRow] = useState<NamingRow>({
    opening: 0,
  });

  return {
    naming,
    // Where the form shows. Picked on opening, so turning a phone doesn't swap
    // the form and lose the name.
    itemInRow: modal ? undefined : naming,
    itemInModal: modal ? naming : undefined,
    closed,
    toggle: (item: NamedItem) =>
      setRow((row) =>
        row.naming === item
          ? { ...row, naming: undefined, closed: item }
          : {
              naming: item,
              // A move tree's form has a board, so it never fits in a row.
              modal: item === 'moveTree' || isSmallScreen(),
              // Stryker disable next-line ArithmeticOperator: each opening only has to differ from the last.
              opening: row.opening + 1,
            },
      ),
    // A save can finish after its row was closed and another opened, even one
    // of the same type, so this only closes the opening it was rendered with.
    close: () =>
      setRow((row) =>
        row.opening === opening && row.naming
          ? { ...row, naming: undefined, closed: row.naming }
          : row,
      ),
  };
}
