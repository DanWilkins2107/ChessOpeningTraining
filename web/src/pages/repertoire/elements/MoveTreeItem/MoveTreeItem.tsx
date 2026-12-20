import { Link, generatePath } from 'react-router-dom';
import { MOVE_TREE_ROUTE_PATH } from '../../../MoveTree/router.constants';
import { PawnTile } from '../PawnTile/PawnTile';
import type { RepertoireMoveTree } from '../RepertoireMoveTree/RepertoireMoveTree';
import { DragHandle, dropClass, useTreeDrag } from '../TreeDrag/TreeDrag';
import './MoveTreeItem.css';

export function MoveTreeItem({
  moveTree: { id, name, side, folder_id },
}: {
  moveTree: RepertoireMoveTree;
}) {
  const { drag, drop } = useTreeDrag();
  const source = drag?.id === id ? ' tree-drag-source' : '';
  return (
    <li
      className={`move-tree-item-row${source}${dropClass(drop, id)}`}
      data-drag-row
      data-kind="tree"
      data-id={id}
      data-parent={folder_id ?? ''}
    >
      <Link
        className="move-tree-item"
        to={generatePath(MOVE_TREE_ROUTE_PATH, { moveTreeId: id })}
      >
        <PawnTile side={side} />
        <span className="move-tree-item-name">{name}</span>
        <DragHandle id={id} kind="tree" name={name} />
      </Link>
    </li>
  );
}
