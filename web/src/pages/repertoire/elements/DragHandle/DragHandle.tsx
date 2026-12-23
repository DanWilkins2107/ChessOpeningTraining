import { DragHandleIcon } from '../DragHandleIcon/DragHandleIcon';
import type { TreeDrag } from '../TreeDrag/TreeDrag';
import { useTreeDrag } from '../useTreeDrag/useTreeDrag';
import './DragHandle.css';

// Pointer only, so it is hidden from assistive tech.
export function DragHandle({ item }: { item: TreeDrag }) {
  const {
    onPointerDown,
    onPointerMove,
    onPointerUp,
    onPointerCancel,
    onClick,
  } = useTreeDrag().handleProps(item);
  return (
    <span
      className="drag-handle"
      title="Drag to move"
      aria-hidden="true"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerCancel}
      onClick={onClick}
    >
      <DragHandleIcon />
    </span>
  );
}
