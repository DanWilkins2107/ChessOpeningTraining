import { useEffect, useRef, useState } from 'react';
import { onceInView } from '../onceInView/onceInView';

// Turns true the first time the element is well on screen, and stays true.
export function useInView<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => onceInView(ref.current!, () => setSeen(true)), []);

  return { ref, seen };
}
