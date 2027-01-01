import { SLIDE_TIMING } from './slide.constants';

export function slide(row: HTMLElement, from: DOMRect | undefined) {
  if (from === undefined) return;
  const to = row.getBoundingClientRect();
  const dx = from.left - to.left;
  const dy = from.top - to.top;
  if (dx === 0 && dy === 0) return;
  row.animate(
    [{ transform: `translate(${dx}px, ${dy}px)` }, { transform: 'none' }],
    SLIDE_TIMING,
  );
}
