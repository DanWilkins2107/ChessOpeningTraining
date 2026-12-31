import { MoveTreeMenu } from '../../../../../../../../../../shared/MoveTreeMenu/MoveTreeMenu';
import { useRowEdit } from '../../../../../../../../../../shared/useRowEdit/useRowEdit';
import { RenameMoveTreeForm } from '../../../../../../../../../../shared/RenameMoveTreeForm/RenameMoveTreeForm';
import { DeleteOpenTree } from './elements/DeleteOpenTree/DeleteOpenTree';
import { TitleName } from './elements/TitleName/TitleName';
import './MoveTreeTitle.css';

type MoveTreeTitleProps = {
  id: string;
  name: string;
  stopCountingAsUnsaved: () => void;
  refetch: () => Promise<unknown>;
};

export function MoveTreeTitle({
  id,
  name,
  refetch,
  stopCountingAsUnsaved,
}: MoveTreeTitleProps) {
  const { editing, editJustClosed, startEdit, closeEdit } = useRowEdit();

  if (editing === 'delete')
    return (
      <DeleteOpenTree
        id={id}
        name={name}
        stopCountingAsUnsaved={stopCountingAsUnsaved}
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
