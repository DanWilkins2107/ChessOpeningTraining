import { treeRowClass } from '../../shared/treeRowClass/treeRowClass';
import { useTreeDrag } from '../../shared/useTreeDrag/useTreeDrag';
import './TopLevelDrop.css';

const ID = 'top_level';

// Stands in for the top level's move trees when it has none, so one can still
// be dragged out of its folder. Only shows while a move tree is dragged.
export function TopLevelDrop() {
  const treeDrag = useTreeDrag();
  if (treeDrag.drag?.kind !== 'move_tree') return null;
  return (
    <li
      className={`top-level-drop ${treeRowClass(ID, treeDrag)}`}
      data-tree-row="top_level"
      data-tree-id={ID}
    >
      Move out of folder
    </li>
  );
}
