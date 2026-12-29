import { useEffect, useRef, useState } from 'react';

const MIN_SHARE_ON_SCREEN = 0.4;

// Turns true the first time the element is well on screen, and stays true.
export function useInView<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (
          !entries.some(
            (entry) => entry.intersectionRatio >= MIN_SHARE_ON_SCREEN,
          )
        )
          return;
        setSeen(true);
        observer.disconnect();
      },
      { threshold: MIN_SHARE_ON_SCREEN },
    );
    observer.observe(ref.current!);
    return () => observer.disconnect();
  }, []);

  return { ref, seen };
}
