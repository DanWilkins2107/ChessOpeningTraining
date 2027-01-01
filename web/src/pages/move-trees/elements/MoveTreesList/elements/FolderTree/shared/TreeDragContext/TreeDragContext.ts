import { createContext } from 'react';
import type { TreeDragState } from '../TreeDragState/TreeDragState';

export const TreeDragContext = createContext<TreeDragState>({
  drag: null,
  drop: null,
  handleProps: () => ({}),
});
