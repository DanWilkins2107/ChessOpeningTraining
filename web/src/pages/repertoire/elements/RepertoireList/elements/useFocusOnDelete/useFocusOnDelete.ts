import { useEffect, useRef } from 'react';

export function useFocusOnDelete(folderCount: number) {
  const heading = useRef<HTMLHeadingElement>(null);
  const shownCount = useRef(folderCount);

  useEffect(() => {
    // Deleting a folder takes its row away, dropping its focus to the body.
    // Focus anywhere else means the user has moved on, so it is left alone.
    if (
      folderCount < shownCount.current &&
      document.activeElement === document.body
    )
      heading.current!.focus({ preventScroll: true });
    shownCount.current = folderCount;
  }, [folderCount]);

  return heading;
}
