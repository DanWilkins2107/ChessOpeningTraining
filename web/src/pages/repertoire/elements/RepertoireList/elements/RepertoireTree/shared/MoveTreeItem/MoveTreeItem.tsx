import { Link, generatePath } from 'react-router-dom';
import { MOVE_TREE_ROUTE_PATH } from '../../../../../../../MoveTree/router.constants';
import { DragHandle } from '../DragHandle/DragHandle';
import { MoveTreeName } from '../../../../../../../../shared/MoveTreeName/MoveTreeName';
import type { RepertoireMoveTree } from '../../../../../../../../shared/RepertoireMoveTree/RepertoireMoveTree';
import { treeRowClass } from '../treeRowClass/treeRowClass';
import { useTreeDrag } from '../useTreeDrag/useTreeDrag';
import './MoveTreeItem.css';

export function MoveTreeItem({
  moveTree: { id, name, side, folder_id },
}: {
  moveTree: RepertoireMoveTree;
}) {
  const treeDrag = useTreeDrag();
  return (
    <li
      className={treeRowClass(id, treeDrag)}
      data-tree-row="move_tree"
      data-tree-id={id}
      data-tree-parent={folder_id}
    >
      {/* Not natively draggable, or that drag would cancel the handle's. */}
      <Link
        className="move-tree-item"
        draggable={false}
        to={generatePath(MOVE_TREE_ROUTE_PATH, { moveTreeId: id })}
      >
        <MoveTreeName name={name} side={side} />
        <DragHandle item={{ id, kind: 'move_tree' }} />
      </Link>
    </li>
  );
}
