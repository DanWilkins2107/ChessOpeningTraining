import { useEffect, useRef } from 'react';

// A half-typed name is kept while its folder is closed, so opening the folder
// puts the cursor back in it. Returns the ref for the name's input.
export function useNameFocus(expanded: boolean) {
  const nameInput = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (expanded) nameInput.current?.focus();
  }, [expanded]);

  return nameInput;
}
