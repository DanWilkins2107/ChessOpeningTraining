import { createContext } from 'react';
import type { HTMLAttributes } from 'react';
import type { TreeDrag } from '../TreeDrag/TreeDrag';
import type { TreeDrop } from '../TreeDrop/TreeDrop';

export type HandleProps = Pick<
  HTMLAttributes<HTMLElement>,
  | 'onPointerDown'
  | 'onPointerMove'
  | 'onPointerUp'
  | 'onPointerCancel'
  | 'onClick'
>;

export type TreeDragState = {
  drag: TreeDrag | null;
  drop: TreeDrop | null;
  handleProps: (item: TreeDrag) => HandleProps;
};

// Outside a TreeDragProvider nothing drags.
export const TreeDragContext = createContext<TreeDragState>({
  drag: null,
  drop: null,
  handleProps: () => ({}),
});
