import { useState } from 'react';
import type { NamedItem } from '../NamedItem/NamedItem';
import type { NamingRow } from '../NamingRow/NamingRow';

// The width at which Modal becomes a bottom sheet.
const isSmallScreen = () => matchMedia('(width <= 600px)').matches;

export function useNamingRow(controlled?: {
  form?: NamingRow;
  setForm: (update: (form?: NamingRow) => NamingRow | undefined) => void;
}) {
  const [local, setLocal] = useState<NamingRow>();
  const { form, setForm } = controlled ?? { form: local, setForm: setLocal };
  const naming = form?.naming;
  // Focus belongs to this mount, even when the tree owns the form.
  const [previous, setPrevious] = useState(naming);
  const [closed, setClosed] = useState<NamedItem>();
  if (previous !== naming) {
    setPrevious(naming);
    setClosed(naming ? undefined : previous);
  }

  return {
    naming,
    itemInRow: form?.modal ? undefined : naming,
    itemInModal: form?.modal ? naming : undefined,
    closed,
    toggle(item: NamedItem) {
      const next = {
        naming: item,
        // Picked on opening, so turning a phone doesn't swap the form and lose
        // the name. A move tree's form has a board, so it never fits in a row.
        modal: item === 'moveTree' || isSmallScreen(),
      };
      setForm((current) => (current?.naming === item ? undefined : next));
    },
    // A save can finish after its row was closed and another opened, even one
    // of the same type, so this only closes the form it was rendered with.
    close: () => setForm((current) => (current === form ? undefined : current)),
  };
}
