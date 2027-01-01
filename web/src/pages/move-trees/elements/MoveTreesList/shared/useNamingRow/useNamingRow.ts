import { useState } from 'react';
import type { NamedItem } from '../NamedItem/NamedItem';
import type { NamingForm } from '../NamingForm/NamingForm';
import { useClosedItem } from './elements/useClosedItem/useClosedItem';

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
  const itemInModal = namingForm?.modal ? naming : undefined;
  const closed = useClosedItem(naming);

  return {
    naming,
    itemInRow: itemInModal ? undefined : naming,
    itemInModal,
    closed,
    toggle(item: NamedItem) {
      const nextNamingForm = {
        naming: item,
        // Picked on opening, so turning a phone doesn't swap the form and lose
        // the name. A move tree's form has a board, so it never fits in a row.
        modal: item === 'moveTree' || isSmallScreen(),
      };
      setNamingForm((current) =>
        current?.naming === item ? undefined : nextNamingForm,
      );
    },
    // A save can finish after its row was closed and another opened, even one
    // of the same type, so this only closes the form it was rendered with.
    close: () =>
      setNamingForm((current) =>
        current === namingForm ? undefined : current,
      ),
  };
}
