import { useEffect, useRef, useState } from 'react';
import type { PointerEvent, ReactNode } from 'react';
import type { TreeDrag } from '../../shared/TreeDrag/TreeDrag';
import { TreeDragContext } from '../../shared/TreeDragContext/TreeDragContext';
import type { TreeDragState } from '../../shared/TreeDragState/TreeDragState';
import type { TreeDrop } from '../../shared/TreeDrop/TreeDrop';
import { dropAt } from './elements/dropAt/dropAt';
import { fadeOut } from './elements/fadeOut/fadeOut';
import { pickUp } from './elements/pickUp/pickUp';
import { rowAt } from './elements/rowAt/rowAt';
import './TreeDragProvider.css';

type Lift = {
  pointerId: number;
  drag: TreeDrag;
  drop: TreeDrop | null;
  ghost: HTMLElement;
  left: number;
  grabY: number;
};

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
      document
        .querySelectorAll('[data-tree-ghost]')
        .forEach((ghost) => ghost.remove());
    },
    // Stryker disable next-line ArrayDeclaration: any constant dependency runs this once.
    [],
  );

  const heldBy = ({ pointerId }: PointerEvent) =>
    // Another finger neither moves nor drops what this pointer lifted.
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
      area.current!.setPointerCapture(event.pointerId);
      lift.current = {
        pointerId: event.pointerId,
        drag: item,
        drop: null,
        ...pickUp(event),
      };
      document.body.dataset.treeDragging = '';
      setDrag(item);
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
