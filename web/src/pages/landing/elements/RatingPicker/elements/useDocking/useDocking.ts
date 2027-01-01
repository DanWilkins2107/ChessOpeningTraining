import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { prefersReducedMotion } from '../../../../../../shared/prefersReducedMotion/prefersReducedMotion';

// Keep in sync with web/src/pages/landing/elements/RatingPicker/RatingPicker.css
const SLIDE = { duration: 450, easing: 'cubic-bezier(0.3, 0, 0.2, 1)' };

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
    lastSlide.current?.cancel();
    lastSlide.current = slide(
      oval.current!,
      ovalRectBeforeMove.current,
      docked,
    );
  }, [docked]);

  return { slot, oval, docked };
}

function slide(oval: HTMLElement, from: DOMRect, docked: boolean) {
  const to = oval.getBoundingClientRect();
  const dx = docked
    ? from.right - to.right
    : from.left + from.width / 2 - (to.left + to.width / 2);
  const dy = from.top - to.top;
  return oval.animate(
    [{ transform: `translate(${dx}px, ${dy}px)` }, { transform: 'none' }],
    SLIDE,
  );
}
