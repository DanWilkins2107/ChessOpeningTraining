import { useEffect, useRef } from 'react';

// Call it from the component that renders Modal: a parent's effects run after
// its children's, so this runs once Modal has opened. Opening focuses the first
// button, whatever has autoFocus.
export function useFocusOnOpen() {
  const buttonToFocus = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    buttonToFocus.current!.focus();
  }, []);

  return buttonToFocus;
}
