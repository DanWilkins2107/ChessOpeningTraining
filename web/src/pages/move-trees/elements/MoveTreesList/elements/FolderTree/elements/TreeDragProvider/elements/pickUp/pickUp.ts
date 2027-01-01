import type { PointerEvent } from 'react';
import './pickUp.css';

export function pickUp(event: PointerEvent<HTMLElement>) {
  const handle = event.currentTarget;
  const row = handle.closest<HTMLElement>('[data-tree-row]') ?? handle;
  const rect = row.getBoundingClientRect();
  // as-reason: cloneNode is typed as Node, but a clone of an element is one.
  const ghost = row.cloneNode(true) as HTMLElement;
  // The ghost is no row, so it is never a drop target or slid into place.
  delete ghost.dataset.treeRow;
  ghost.dataset.treeGhost = '';
  ghost.classList.add('tree-drag-ghost');
  ghost.style.width = `${rect.width}px`;
  ghost.style.transform = `translate(${rect.left}px, ${rect.top}px)`;
  document.body.append(ghost);
  return { ghost, left: rect.left, grabY: event.clientY - rect.top };
}
