import { useEffect, useRef } from 'react';

export function useFocusOnUnlock(locked: boolean) {
  const target = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!locked) return;
    const next = target.current!;
    // Unlocking takes the save card away, dropping its focus to the body. Focus
    // anywhere else means the user has moved on, so it is left alone.
    return () => {
      if (document.activeElement === document.body) next.focus();
    };
  }, [locked]);

  return target;
}
