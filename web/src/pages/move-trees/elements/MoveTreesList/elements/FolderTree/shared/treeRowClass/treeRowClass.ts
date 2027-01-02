import type { TreeDragState } from '../TreeDragState/TreeDragState';
import './treeRowClass.css';

export function treeRowClass(
  id: string,
  { drag, drop }: Pick<TreeDragState, 'drag' | 'drop'>,
) {
  const dropClasses = {
    before: 'tree-drop-before',
    after: 'tree-drop-after',
    into: 'tree-drop-into',
  };
  return [
    'tree-row',
    drag?.id === id && 'tree-row-lifted',
    drop?.targetId === id && dropClasses[drop.mode],
  ]
    .filter(Boolean)
    .join(' ');
}
