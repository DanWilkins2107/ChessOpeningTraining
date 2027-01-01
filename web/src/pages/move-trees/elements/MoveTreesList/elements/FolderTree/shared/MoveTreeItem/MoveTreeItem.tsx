import { useFolderTreeRow } from '../useFolderTreeRow/useFolderTreeRow';
import { Link, generatePath } from 'react-router-dom';
import { MOVE_TREE_ROUTE_PATH } from '../../../../../../../MoveTree/router.constants';
import { MoveTreeRowEditor } from './elements/MoveTreeRowEditor/MoveTreeRowEditor';
import { MoveTreeName } from '../../../../../../../../shared/MoveTreeName/MoveTreeName';
import type { MoveTreeSummary } from '../../../../../../../../shared/MoveTreeSummary/MoveTreeSummary';
import { FolderTreeRow } from '../FolderTreeRow/FolderTreeRow';
import { MoveTreeMenu } from '../../../../../../../../shared/MoveTreeMenu/MoveTreeMenu';
import { treeRowClass } from '../treeRowClass/treeRowClass';
import { useTreeDrag } from '../useTreeDrag/useTreeDrag';
import './MoveTreeItem.css';

type MoveTreeItemProps = {
  moveTree: MoveTreeSummary;
  refetch: () => Promise<unknown>;
};

export function MoveTreeItem({ moveTree, refetch }: MoveTreeItemProps) {
  const { id, name, side, folder_id } = moveTree;
  const treeDrag = useTreeDrag();
  const { editing, editJustClosed, startEdit, closeEdit } =
    useFolderTreeRow(id).edit;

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
            <MoveTreeMenu
              name={name}
              editJustClosed={editJustClosed}
              startEdit={startEdit}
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
