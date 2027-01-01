import { useEffect, useRef } from 'react';

export function useFocusOnDelete(itemCount: number) {
  const heading = useRef<HTMLHeadingElement>(null);
  const shownCount = useRef(itemCount);

  useEffect(() => {
    if (
      itemCount < shownCount.current &&
      document.activeElement === document.body
    )
      heading.current!.focus({ preventScroll: true });
    shownCount.current = itemCount;
  }, [itemCount]);

  return heading;
}
