import { useEffect, useRef, useState } from 'react';
import { MIN_SHARE_ON_SCREEN } from './useInView.constants';

// Turns true the first time the element is well on screen, and stays true.
export function useInView<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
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
