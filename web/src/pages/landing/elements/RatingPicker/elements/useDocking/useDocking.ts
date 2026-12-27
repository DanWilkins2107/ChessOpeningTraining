import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { prefersReducedMotion } from '../../../../../../shared/prefersReducedMotion/prefersReducedMotion';

// Matches --docking-time in RatingPicker.css.
const SLIDE = { duration: 450, easing: 'cubic-bezier(0.3, 0, 0.2, 1)' };

// Docks the oval once its slot in the page scrolls off the top of the screen,
// sliding it there and back.
export function useDocking() {
  const slot = useRef<HTMLDivElement>(null);
  const oval = useRef<HTMLElement>(null);
  const before = useRef<DOMRect>(null);
  const [docked, setDocked] = useState(false);

  useEffect(() => {
    const dockIfScrolledPast = () => {
      before.current = oval.current!.getBoundingClientRect();
      setDocked(slot.current!.getBoundingClientRect().top < 0);
    };
    addEventListener('scroll', dockIfScrolledPast, { passive: true });
    return () => removeEventListener('scroll', dockIfScrolledPast);
  }, []);

  useLayoutEffect(() => {
    if (before.current === null || prefersReducedMotion()) return;
    slide(oval.current!, before.current, docked);
  }, [docked]);

  return { slot, oval, docked };
}

// The oval changes size as it slides, so this measures from the part that stays
// put: its right edge when docked, its middle when not.
function slide(oval: HTMLElement, from: DOMRect, docked: boolean) {
  const to = oval.getBoundingClientRect();
  const dx = docked
    ? from.right - to.right
    : from.left + from.width / 2 - (to.left + to.width / 2);
  const dy = from.top - to.top;
  oval.animate(
    [{ transform: `translate(${dx}px, ${dy}px)` }, { transform: 'none' }],
    SLIDE,
  );
}
