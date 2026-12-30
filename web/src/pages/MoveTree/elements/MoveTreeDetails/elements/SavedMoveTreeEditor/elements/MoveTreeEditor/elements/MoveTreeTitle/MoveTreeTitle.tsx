import { ConfirmDelete } from '../../../../../../../../../../shared/ConfirmDelete/ConfirmDelete';
import { MoveTreeMenu } from '../../../../../../../../../../shared/MoveTreeMenu/MoveTreeMenu';
import { useRowEdit } from '../../../../../../../../../../shared/useRowEdit/useRowEdit';
import { RenameMoveTreeForm } from '../../../../../../../../../../shared/RenameMoveTreeForm/RenameMoveTreeForm';
import { TitleName } from './elements/TitleName/TitleName';
import './MoveTreeTitle.css';

type MoveTreeTitleProps = {
  id: string;
  name: string;
  onDeleted: () => Promise<unknown>;
  refetch: () => Promise<unknown>;
};

export function MoveTreeTitle({
  id,
  name,
  refetch,
  onDeleted,
}: MoveTreeTitleProps) {
  const { editing, editJustClosed, startEdit, closeEdit } = useRowEdit();

  if (editing === 'delete')
    return (
      <ConfirmDelete
        table="move_trees"
        id={id}
        name={name}
        onDeleted={onDeleted}
        onClose={closeEdit}
      />
    );

  if (editing === 'rename')
    return (
      <RenameMoveTreeForm
        id={id}
        name={name}
        onRenamed={refetch}
        onClose={closeEdit}
      />
    );

  return (
    <div className="move-tree-title">
      <TitleName name={name} />
      <MoveTreeMenu
        name={name}
        editJustClosed={editJustClosed}
        startEdit={startEdit}
      />
    </div>
  );
}
