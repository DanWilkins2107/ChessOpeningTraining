import { useEffect, useRef } from 'react';

export function useFocusOnUnlock(locked: boolean) {
  const target = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!locked) return;
    const next = target.current!;
    return () => {
      if (document.activeElement === document.body) next.focus();
    };
  }, [locked]);

  return target;
}
