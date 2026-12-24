import { useEffect, useRef } from 'react';

// For the button that opened a row or form: focuses it once `closed` is true.
export function useRefocus(closed: boolean) {
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    // Closing a row drops its focus to the body. Focus anywhere else means the
    // user has moved on, so it is left alone.
    if (closed && document.activeElement === document.body)
      button.current?.focus();
  }, [closed]);

  return button;
}
