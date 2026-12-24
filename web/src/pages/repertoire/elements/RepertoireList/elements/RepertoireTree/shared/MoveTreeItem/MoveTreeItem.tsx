import { useState } from 'react';
import { Link, generatePath } from 'react-router-dom';
import { MOVE_TREE_ROUTE_PATH } from '../../../../../../../MoveTree/router.constants';
import {
  RenameButton,
  RenameMoveTree,
} from '../../../../../../../../shared/RenameMoveTree/RenameMoveTree';
import { DragHandle } from '../DragHandle/DragHandle';
import { PawnTile } from '../../../../shared/PawnTile/PawnTile';
import type { RepertoireMoveTree } from '../../../../shared/RepertoireMoveTree/RepertoireMoveTree';
import { treeRowClass } from '../treeRowClass/treeRowClass';
import { useTreeDrag } from '../useTreeDrag/useTreeDrag';
import './MoveTreeItem.css';

export function MoveTreeItem({
  moveTree: { id, name, side, folder_id },
}: {
  moveTree: RepertoireMoveTree;
}) {
  const treeDrag = useTreeDrag();
  const [renaming, setRenaming] = useState(false);

  if (renaming)
    return (
      <li>
        <RenameMoveTree
          id={id}
          name={name}
          side={side}
          onClose={() => setRenaming(false)}
        />
      </li>
    );

  return (
    <li
      className={treeRowClass(id, treeDrag)}
      data-tree-row="move_tree"
      data-tree-id={id}
      data-tree-parent={folder_id}
    >
      <div className="move-tree-item-row">
        {/* Not natively draggable, or that drag would cancel the handle's. */}
        <Link
          className="move-tree-item"
          draggable={false}
          to={generatePath(MOVE_TREE_ROUTE_PATH, { moveTreeId: id })}
        >
          <PawnTile side={side} />
          <span className="move-tree-item-name">{name}</span>
        </Link>
        <div className="move-tree-item-actions">
          <RenameButton name={name} onClick={() => setRenaming(true)} />
        </div>
        <DragHandle item={{ id, kind: 'move_tree' }} />
      </div>
    </li>
  );
}
