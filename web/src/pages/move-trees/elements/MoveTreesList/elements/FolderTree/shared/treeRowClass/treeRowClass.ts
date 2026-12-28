import type { TreeDragState } from '../TreeDragState/TreeDragState';
import './treeRowClass.css';

const DROP_CLASSES = {
  before: 'tree-drop-before',
  after: 'tree-drop-after',
  into: 'tree-drop-into',
};

export function treeRowClass(
  id: string,
  { drag, drop }: Pick<TreeDragState, 'drag' | 'drop'>,
) {
  return [
    'tree-row',
    drag?.id === id && 'tree-row-lifted',
    drop?.targetId === id && DROP_CLASSES[drop.mode],
  ]
    .filter(Boolean)
    .join(' ');
}
