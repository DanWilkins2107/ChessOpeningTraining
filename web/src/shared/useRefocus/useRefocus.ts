import { useEffect, useRef } from 'react';

export function useRefocus(closed: boolean | string | undefined) {
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (closed && document.activeElement === document.body)
      button.current!.focus();
  }, [closed]);

  return button;
}
