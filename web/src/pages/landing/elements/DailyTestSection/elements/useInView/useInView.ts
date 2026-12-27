import { useEffect, useRef, useState } from 'react';

// How much of the element has to be on screen.
const THRESHOLD = 0.4;

// Turns true the first time the element is well on screen, and stays true.
export function useInView() {
  const ref = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        setSeen(true);
        observer.disconnect();
      },
      { threshold: THRESHOLD },
    );
    observer.observe(ref.current!);
    return () => observer.disconnect();
  }, []);

  return { ref, seen };
}
