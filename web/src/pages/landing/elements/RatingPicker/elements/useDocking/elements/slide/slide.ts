import { SLIDE } from './slide.constants';

// The oval changes size as it slides, so this measures from the part that stays
// put: its right edge when docked, its middle when not.
export function slide(oval: HTMLElement, from: DOMRect, docked: boolean) {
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
