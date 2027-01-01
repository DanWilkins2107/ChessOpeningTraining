import { treeRowClass } from '../../shared/treeRowClass/treeRowClass';
import { useTreeDrag } from '../../shared/useTreeDrag/useTreeDrag';
import { TOP_LEVEL_ID } from './TopLevelDrop.constants';
import './TopLevelDrop.css';

export function TopLevelDrop() {
  const treeDrag = useTreeDrag();
  if (treeDrag.drag?.kind !== 'move_tree') return null;
  return (
    <li
      className={`top-level-drop ${treeRowClass(TOP_LEVEL_ID, treeDrag)}`}
      data-tree-row="top_level"
      data-tree-id={TOP_LEVEL_ID}
    >
      Move out of folder
    </li>
  );
}
