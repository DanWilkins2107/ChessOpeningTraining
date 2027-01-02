import { useEffect, useRef } from 'react';

export function useNameFocus(expanded: boolean) {
  const nameInput = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (expanded) nameInput.current?.focus();
  }, [expanded]);

  return nameInput;
}
