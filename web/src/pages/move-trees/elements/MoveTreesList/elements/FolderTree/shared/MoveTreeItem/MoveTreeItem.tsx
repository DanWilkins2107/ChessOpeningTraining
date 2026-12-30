import { useKeepRow } from '../useKeepRow/useKeepRow';
import type { SetKeptRowIds } from '../SetKeptRowIds/SetKeptRowIds';
import { BinIcon } from '../BinIcon/BinIcon';
import { Link, generatePath } from 'react-router-dom';
import { MOVE_TREE_ROUTE_PATH } from '../../../../../../../MoveTree/router.constants';
import { MoveTreeRowEditor } from './elements/MoveTreeRowEditor/MoveTreeRowEditor';
import { MoveTreeName } from '../../../../../../../../shared/MoveTreeName/MoveTreeName';
import { PencilIcon } from '../../../../../../../../shared/PencilIcon/PencilIcon';
import type { MoveTreeSummary } from '../../../../../../../../shared/MoveTreeSummary/MoveTreeSummary';
import { FolderTreeRow } from '../FolderTreeRow/FolderTreeRow';
import { RowMenu } from '../RowMenu/RowMenu';
import { treeRowClass } from '../treeRowClass/treeRowClass';
import { useRowEdit } from '../useRowEdit/useRowEdit';
import { useTreeDrag } from '../useTreeDrag/useTreeDrag';
import './MoveTreeItem.css';

type MoveTreeItemProps = {
  moveTree: MoveTreeSummary;
  setKeptRowIds?: SetKeptRowIds;
  refetch: () => Promise<unknown>;
};

export function MoveTreeItem({
  moveTree,
  refetch,
  setKeptRowIds,
}: MoveTreeItemProps) {
  const { id, name, side, folder_id } = moveTree;
  const treeDrag = useTreeDrag();
  const { editing, editJustClosed, startEdit, closeEdit } = useRowEdit();
  useKeepRow(id, !!editing, setKeptRowIds);

  return (
    <li
      className={treeRowClass(id, treeDrag)}
      data-tree-row="move_tree"
      data-tree-id={id}
      data-tree-parent={folder_id}
    >
      <MoveTreeRowEditor
        editing={editing}
        moveTree={moveTree}
        onRenamedOrDeleted={refetch}
        onClose={closeEdit}
      >
        <FolderTreeRow
          item={{ id, kind: 'move_tree' }}
          actions={
            <RowMenu
              name={name}
              lastClosed={editJustClosed ? 'edit' : undefined}
              actions={[
                {
                  label: 'Rename',
                  icon: <PencilIcon />,
                  onClick: () => startEdit('rename'),
                },
                {
                  label: 'Delete',
                  icon: <BinIcon />,
                  variant: 'danger',
                  onClick: () => startEdit('delete'),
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
        </FolderTreeRow>
      </MoveTreeRowEditor>
    </li>
  );
}
