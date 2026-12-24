import { useEffect, useRef, useState } from 'react';
import type { PointerEvent, ReactNode } from 'react';
import type { TreeDrag } from '../../shared/TreeDrag/TreeDrag';
import { TreeDragContext } from '../../shared/TreeDragContext/TreeDragContext';
import type { TreeDragState } from '../../shared/TreeDragState/TreeDragState';
import type { TreeDrop } from '../../shared/TreeDrop/TreeDrop';
import type { TreeRow } from './shared/TreeRow/TreeRow';
import { dropAt } from './elements/dropAt/dropAt';
import './TreeDragProvider.css';

const GHOST = 'tree-drag-ghost';
const GHOST_FADE_MS = 150;

type Lift = {
  pointerId: number;
  drag: TreeDrag;
  drop: TreeDrop | null;
  ghost: HTMLElement;
  left: number;
  grabY: number;
};

// Drags rows of the repertoire tree by their handles. The row lifts into a
// ghost that follows the pointer up and down, while the row under it shows
// where it would land. Dropping hands the drag and drop to onDrop.
export function TreeDragProvider({
  onDrop,
  children,
}: {
  onDrop: (drag: TreeDrag, drop: TreeDrop) => void;
  children: ReactNode;
}) {
  const [drag, setDrag] = useState<TreeDrag | null>(null);
  const [drop, setDrop] = useState<TreeDrop | null>(null);
  const lift = useRef<Lift | null>(null);
  const area = useRef<HTMLDivElement>(null);

  // Unmounting mid-drag leaves no ghost or grabbing cursor behind.
  useEffect(
    () => () => {
      delete document.body.dataset.treeDragging;
      document.querySelectorAll(`.${GHOST}`).forEach((ghost) => ghost.remove());
    },
    [],
  );

  // What this pointer has lifted: another finger neither moves nor drops it.
  const heldBy = ({ pointerId }: PointerEvent) =>
    lift.current?.pointerId === pointerId ? lift.current : null;

  function letGo() {
    lift.current = null;
    delete document.body.dataset.treeDragging;
    setDrag(null);
    setDrop(null);
  }

  function follow(event: PointerEvent) {
    const held = heldBy(event);
    if (held === null) return;
    held.ghost.style.transform = `translate(${held.left}px, ${event.clientY - held.grabY}px)`;
    const over = rowAt(event.clientX, event.clientY, held.drag);
    if (over === null) return;
    held.drop = over.inDragged
      ? null
      : dropAt(held.drag, over.row, over.upperHalf);
    setDrop(held.drop);
  }

  function release(event: PointerEvent) {
    const held = heldBy(event);
    if (held === null) return;
    letGo();
    if (held.drop === null) {
      held.ghost.remove();
      return;
    }
    onDrop(held.drag, held.drop);
    fadeOut(held.ghost);
  }

  function cancel(event: PointerEvent) {
    const held = heldBy(event);
    if (held === null) return;
    letGo();
    held.ghost.remove();
  }

  const handleProps: TreeDragState['handleProps'] = (item) => ({
    onPointerDown: (event) => {
      // One row at a time: a second finger lifts nothing.
      if (event.button !== 0 || lift.current !== null) return;
      event.preventDefault();
      event.stopPropagation();
      // Not the handle: its row can move mid-drag, which would end the capture.
      area.current?.setPointerCapture(event.pointerId);
      lift.current = {
        pointerId: event.pointerId,
        drag: item,
        drop: null,
        ...pickUp(event),
      };
      document.body.dataset.treeDragging = '';
      setDrag(item);
    },
    // The handle sits inside a link or beside a toggle; using it does neither.
    onClick: (event) => {
      event.preventDefault();
      event.stopPropagation();
    },
  });

  return (
    <TreeDragContext.Provider value={{ drag, drop, handleProps }}>
      <div
        ref={area}
        onPointerMove={follow}
        onPointerUp={release}
        onPointerCancel={cancel}
      >
        {children}
      </div>
    </TreeDragContext.Provider>
  );
}

function pickUp(event: PointerEvent<HTMLElement>) {
  const handle = event.currentTarget;
  const row = handle.closest<HTMLElement>('[data-tree-row]') ?? handle;
  const rect = row.getBoundingClientRect();
  // as-reason: cloneNode is typed as Node, but a clone of an element is one.
  const ghost = row.cloneNode(true) as HTMLElement;
  // The ghost is no row, so it is never a drop target or slid into place.
  delete ghost.dataset.treeRow;
  ghost.dataset.treeGhost = '';
  ghost.classList.add(GHOST);
  ghost.style.width = `${rect.width}px`;
  ghost.style.transform = `translate(${rect.left}px, ${rect.top}px)`;
  document.body.append(ghost);
  return { ghost, left: rect.left, grabY: event.clientY - rect.top };
}

function rowAt(x: number, y: number, drag: TreeDrag) {
  const element = document
    .elementFromPoint(x, y)
    ?.closest<HTMLElement>('[data-tree-row]');
  if (!element) return null;
  const rect = element.getBoundingClientRect();
  return {
    row: readRow(element),
    upperHalf: y < rect.top + rect.height / 2,
    // A folder can't land among its own contents.
    inDragged: element.closest(`[data-tree-folder="${drag.id}"]`) !== null,
  };
}

const readRow = ({ dataset }: HTMLElement): TreeRow => ({
  // as-reason: rows only ever write a TreeRow kind into data-tree-row.
  kind: dataset.treeRow as TreeRow['kind'],
  id: String(dataset.treeId),
  parentId: dataset.treeParent ?? null,
});

function fadeOut(ghost: HTMLElement) {
  ghost
    .animate([{ opacity: 0 }], { duration: GHOST_FADE_MS })
    .finished.then(() => ghost.remove());
}
