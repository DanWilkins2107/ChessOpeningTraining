import { useContext } from 'react';
import { TreeDragContext } from '../TreeDragContext/TreeDragContext';

export const useTreeDrag = () => useContext(TreeDragContext);
