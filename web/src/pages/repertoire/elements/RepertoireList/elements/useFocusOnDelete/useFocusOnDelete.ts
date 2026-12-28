import { useEffect, useRef } from 'react';

export function useFocusOnDelete(itemCount: number) {
  const heading = useRef<HTMLHeadingElement>(null);
  const shownCount = useRef(itemCount);

  useEffect(() => {
    // Deleting an item takes its row away, dropping its focus to the body.
    // Focus anywhere else means the user has moved on, so it is left alone.
    if (
      itemCount < shownCount.current &&
      document.activeElement === document.body
    )
      heading.current!.focus({ preventScroll: true });
    shownCount.current = itemCount;
  }, [itemCount]);

  return heading;
}
