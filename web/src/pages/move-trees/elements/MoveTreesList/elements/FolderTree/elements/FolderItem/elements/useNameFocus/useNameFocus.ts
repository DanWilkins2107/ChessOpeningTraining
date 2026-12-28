import { useEffect, useRef } from 'react';

export function useNameFocus(expanded: boolean) {
  const nameInput = useRef<HTMLInputElement>(null);

  useEffect(() => {
    // A half-typed name is kept while its folder is closed, so the cursor goes
    // back in it.
    if (expanded) nameInput.current?.focus();
  }, [expanded]);

  return nameInput;
}
