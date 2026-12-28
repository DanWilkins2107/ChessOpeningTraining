import { BinIcon } from '../BinIcon/BinIcon';
import { Link, generatePath } from 'react-router-dom';
import { MOVE_TREE_ROUTE_PATH } from '../../../../../../../MoveTree/router.constants';
import { MoveTreeRowEditor } from './elements/MoveTreeRowEditor/MoveTreeRowEditor';
import { LearnedMeter } from '../../../../../../../../shared/LearnedMeter/LearnedMeter';
import { MoveTreeName } from '../../../../../../../../shared/MoveTreeName/MoveTreeName';
import { PencilIcon } from '../../../../../../../../shared/PencilIcon/PencilIcon';
import type { RepertoireMoveTree } from '../../../../../../../../shared/RepertoireMoveTree/RepertoireMoveTree';
import { RepertoireRow } from '../RepertoireRow/RepertoireRow';
import { RowMenu } from '../RowMenu/RowMenu';
import { treeRowClass } from '../treeRowClass/treeRowClass';
import { useRowEdit } from '../useRowEdit/useRowEdit';
import { useTreeDrag } from '../useTreeDrag/useTreeDrag';
import './MoveTreeItem.css';

type MoveTreeItemProps = {
  moveTree: RepertoireMoveTree;
  refetch: () => Promise<unknown>;
};

export function MoveTreeItem({ moveTree, refetch }: MoveTreeItemProps) {
  const { id, name, side, folder_id } = moveTree;
  const treeDrag = useTreeDrag();
  const { editing, editJustClosed, startEdit, closeEdit } = useRowEdit();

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
        <RepertoireRow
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
            <LearnedMeter name={name} />
          </Link>
        </RepertoireRow>
      </MoveTreeRowEditor>
    </li>
  );
}
