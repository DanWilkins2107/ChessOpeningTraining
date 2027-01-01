import { useState } from 'react';
import type { NamedItem } from '../NamedItem/NamedItem';
import type { NamingForm } from '../NamingForm/NamingForm';

// The width at which Modal becomes a bottom sheet.
const isSmallScreen = () => matchMedia('(width <= 600px)').matches;

export function useNamingRow(controlled?: {
  namingForm?: NamingForm;
  setNamingForm: (
    update: (namingForm?: NamingForm) => NamingForm | undefined,
  ) => void;
}) {
  const [localNamingForm, setLocalNamingForm] = useState<NamingForm>();
  const { namingForm, setNamingForm } = controlled ?? {
    namingForm: localNamingForm,
    setNamingForm: setLocalNamingForm,
  };
  const naming = namingForm?.naming;
  // Focus belongs to this mount, even when the tree owns the form.
  const [previousNaming, setPreviousNaming] = useState(naming);
  const [closed, setClosed] = useState<NamedItem>();
  if (previousNaming !== naming) {
    setPreviousNaming(naming);
    setClosed(naming ? undefined : previousNaming);
  }

  return {
    naming,
    itemInRow: namingForm?.modal ? undefined : naming,
    itemInModal: namingForm?.modal ? naming : undefined,
    closed,
    toggle(item: NamedItem) {
      const next = {
        naming: item,
        // Picked on opening, so turning a phone doesn't swap the form and lose
        // the name. A move tree's form has a board, so it never fits in a row.
        modal: item === 'moveTree' || isSmallScreen(),
      };
      setNamingForm((current) => (current?.naming === item ? undefined : next));
    },
    // A save can finish after its row was closed and another opened, even one
    // of the same type, so this only closes the form it was rendered with.
    close: () =>
      setNamingForm((current) =>
        current === namingForm ? undefined : current,
      ),
  };
}
