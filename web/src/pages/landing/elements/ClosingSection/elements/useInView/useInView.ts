import { useEffect, useRef, useState } from 'react';

const MIN_SHARE_ON_SCREEN = 0.4;

export function useInView() {
  const ref = useRef<HTMLElement>(null);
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
