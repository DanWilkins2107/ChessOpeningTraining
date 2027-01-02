import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { prefersReducedMotion } from '../../../../../../shared/prefersReducedMotion/prefersReducedMotion';
import { slide } from './elements/slide/slide';

// Docks the oval once its slot in the page scrolls off the top of the screen,
// sliding it there and back.
export function useDocking() {
  const slot = useRef<HTMLDivElement>(null);
  const oval = useRef<HTMLElement>(null);
  const ovalRectBeforeMove = useRef<DOMRect>(null);
  const lastSlide = useRef<Animation>(null);
  const [docked, setDocked] = useState(false);

  useEffect(() => {
    const dockOrUndock = () => {
      ovalRectBeforeMove.current = oval.current!.getBoundingClientRect();
      setDocked(slot.current!.getBoundingClientRect().top < 0);
    };
    addEventListener('scroll', dockOrUndock, { passive: true });
    return () => removeEventListener('scroll', dockOrUndock);
  }, []);

  useLayoutEffect(() => {
    if (ovalRectBeforeMove.current === null || prefersReducedMotion()) return;
    // Mid-slide, the oval would be measured where the last slide has it.
    lastSlide.current?.cancel();
    lastSlide.current = slide(
      oval.current!,
      ovalRectBeforeMove.current,
      docked,
    );
  }, [docked]);

  return { slot, oval, docked };
}
