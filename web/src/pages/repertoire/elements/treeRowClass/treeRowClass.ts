import type { TreeDragState } from '../TreeDragContext/TreeDragContext';
import './treeRowClass.css';

const DROP_CLASSES = {
  before: 'tree-drop-before',
  after: 'tree-drop-after',
  into: 'tree-drop-into',
};

// A tree row's classes: faded while it is the one lifted, and marked when the
// drag would land beside or into it.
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
