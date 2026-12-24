import type { HTMLAttributes } from 'react';
import type { TreeDrag } from '../TreeDrag/TreeDrag';
import type { TreeDrop } from '../TreeDrop/TreeDrop';

export type TreeDragState = {
  drag: TreeDrag | null;
  drop: TreeDrop | null;
  handleProps: (
    item: TreeDrag,
  ) => Pick<HTMLAttributes<HTMLElement>, 'onPointerDown' | 'onClick'>;
};
