import { createContext } from 'react';
import type { TreeDragState } from '../TreeDragState/TreeDragState';

// Outside a TreeDragProvider nothing drags.
export const TreeDragContext = createContext<TreeDragState>({
  drag: null,
  drop: null,
  handleProps: () => ({}),
});
