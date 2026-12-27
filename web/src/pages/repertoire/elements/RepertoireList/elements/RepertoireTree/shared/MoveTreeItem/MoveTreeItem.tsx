import { useState } from 'react';
import { Link, generatePath } from 'react-router-dom';
import { MOVE_TREE_ROUTE_PATH } from '../../../../../../../MoveTree/router.constants';
import { MoveTreeName } from '../../../../../../../../shared/MoveTreeName/MoveTreeName';
import { PencilIcon } from '../../../../../../../../shared/PencilIcon/PencilIcon';
import { RenameMoveTreeForm } from '../../../../../../../../shared/RenameMoveTreeForm/RenameMoveTreeForm';
import type { RepertoireMoveTree } from '../../../../../../../../shared/RepertoireMoveTree/RepertoireMoveTree';
import { RepertoireRow } from '../RepertoireRow/RepertoireRow';
import { RowMenu } from '../RowMenu/RowMenu';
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
  // Undefined until first opened, so the menu only takes focus on closing.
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
        <RepertoireRow
          item={{ id, kind: 'move_tree' }}
          actions={
            <RowMenu
              name={name}
              lastClosed={renaming === false ? 'rename' : undefined}
              actions={[
                {
                  label: 'Rename',
                  icon: <PencilIcon />,
                  onClick: () => setRenaming(true),
                },
              ]}
            />
          }
        >
          {/* Not natively draggable: only the handle moves a row. */}
          <Link
            className="move-tree-item"
            draggable={false}
            to={generatePath(MOVE_TREE_ROUTE_PATH, { moveTreeId: id })}
          >
            <MoveTreeName name={name} side={side} />
          </Link>
        </RepertoireRow>
      )}
    </li>
  );
}
