import { useState } from 'react';
import type { NamedItem } from '../../../NamedItem/NamedItem';

// Focus belongs to this mount, even when the tree owns the form.
export function useClosedItem(naming?: NamedItem) {
  const [previousNaming, setPreviousNaming] = useState(naming);
  const [closed, setClosed] = useState<NamedItem>();
  if (previousNaming !== naming) {
    setPreviousNaming(naming);
    setClosed(naming ? undefined : previousNaming);
  }
  return closed;
}
