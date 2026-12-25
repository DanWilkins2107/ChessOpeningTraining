import { DragHandleIcon } from './elements/DragHandleIcon/DragHandleIcon';
import type { TreeDrag } from '../TreeDrag/TreeDrag';
import { useTreeDrag } from '../useTreeDrag/useTreeDrag';
import './DragHandle.css';

export function DragHandle({ item }: { item: TreeDrag }) {
  const { onPointerDown, onClick } = useTreeDrag().handleProps(item);
  return (
    <span
      className="drag-handle"
      title="Drag to move"
      // Pointer only, so it is hidden from assistive tech.
      aria-hidden="true"
      onPointerDown={onPointerDown}
      onClick={onClick}
    >
      <DragHandleIcon />
    </span>
  );
}
