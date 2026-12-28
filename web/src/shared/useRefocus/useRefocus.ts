import { useEffect, useRef } from 'react';

// Takes whether a row has closed, or which one if there are several.
export function useRefocus(closed: boolean | string | undefined) {
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    // Closing a row drops its focus to the body. Focus anywhere else means the
    // user has moved on, so it is left alone.
    if (closed && document.activeElement === document.body)
      button.current!.focus();
  }, [closed]);

  return button;
}
