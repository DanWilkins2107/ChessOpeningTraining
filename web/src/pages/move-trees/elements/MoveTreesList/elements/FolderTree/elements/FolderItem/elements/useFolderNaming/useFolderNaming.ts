import { useRowEdit } from '../../../../../../../../../../shared/useRowEdit/useRowEdit';
import type { NamedItem } from '../../../../../../shared/NamedItem/NamedItem';
import { useNameFocus } from './elements/useNameFocus/useNameFocus';
import { useNamingRow } from '../../../../../../shared/useNamingRow/useNamingRow';

export function useFolderNaming(
  expanded: boolean,
  setExpanded: (open: boolean) => void,
) {
  const edit = useRowEdit();
  const { forgetClosedEdit } = edit;
  const { naming, itemInRow, itemInModal, closed, toggle, close } =
    useNamingRow();
  const nameInput = useNameFocus(expanded);
  function openNaming(item: NamedItem) {
    // Already open, or hidden in a closed folder: keep the name typed so far.
    if (naming === item) nameInput.current?.focus();
    else toggle(item);
    setExpanded(true);
    forgetClosedEdit();
  }

  function closeNaming() {
    close();
    forgetClosedEdit();
  }

  function toggleNaming(item: NamedItem) {
    if (expanded && naming === item) closeNaming();
    else openNaming(item);
  }

  return {
    edit,
    naming,
    itemInRow,
    itemInModal,
    closed,
    nameInput,
    openNaming,
    closeNaming,
    toggleNaming,
  };
}
