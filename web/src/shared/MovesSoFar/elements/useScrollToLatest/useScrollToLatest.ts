import { useEffect, useRef } from 'react';

// A long line scrolls, so keep its latest move in view.
export function useScrollToLatest(moves: string[], asking: boolean) {
  const scroller = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Effects run after mount, so the ref is always set.
    const element = scroller.current!;
    element.scrollTop = element.scrollHeight;
  }, [moves, asking]);

  return scroller;
}
