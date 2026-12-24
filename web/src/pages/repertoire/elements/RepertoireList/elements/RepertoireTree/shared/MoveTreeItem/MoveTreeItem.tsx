import { useState } from 'react';
import { Link, generatePath } from 'react-router-dom';
import { MOVE_TREE_ROUTE_PATH } from '../../../../../../../MoveTree/router.constants';
import { DragHandle } from '../DragHandle/DragHandle';
import { PawnTile } from '../../../../../../../../shared/PawnTile/PawnTile';
import { RenameButton } from '../../../../../../../../shared/RenameButton/RenameButton';
import { RenameMoveTreeForm } from '../../../../../../../../shared/RenameMoveTreeForm/RenameMoveTreeForm';
import type { RepertoireMoveTree } from '../../../../shared/RepertoireMoveTree/RepertoireMoveTree';
import { treeRowClass } from '../treeRowClass/treeRowClass';
import { useTreeDrag } from '../useTreeDrag/useTreeDrag';
import './MoveTreeItem.css';

export function MoveTreeItem({
  moveTree: { id, name, side, folder_id },
  refetch,
}: {
  moveTree: RepertoireMoveTree;
  refetch: () => Promise<unknown>;
}) {
  const treeDrag = useTreeDrag();
  // Undefined until first opened, so the pencil only takes focus on closing.
  const [renaming, setRenaming] = useState<boolean>();

  return (
    <li
      className={treeRowClass(id, treeDrag)}
      data-tree-row="move_tree"
      data-tree-id={id}
      data-tree-parent={folder_id}
    >
      {renaming ? (
        <RenameMoveTreeForm
          id={id}
          name={name}
          side={side}
          onRenamed={refetch}
          onClose={() => setRenaming(false)}
        />
      ) : (
        <div className="move-tree-item-row">
          {/* Not natively draggable: only the handle moves a row. */}
          <Link
            className="move-tree-item"
            draggable={false}
            to={generatePath(MOVE_TREE_ROUTE_PATH, { moveTreeId: id })}
          >
            <PawnTile side={side} />
            <span className="move-tree-item-name">{name}</span>
          </Link>
          <div className="move-tree-item-actions">
            <RenameButton
              name={name}
              focus={renaming === false}
              onClick={() => setRenaming(true)}
            />
          </div>
          <DragHandle item={{ id, kind: 'move_tree' }} />
        </div>
      )}
    </li>
  );
}
