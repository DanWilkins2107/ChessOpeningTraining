import { MoveTreeMenu } from '../../../../../../../../../../shared/MoveTreeMenu/MoveTreeMenu';
import { useRowEdit } from '../../../../../../../../../../shared/useRowEdit/useRowEdit';
import { RenameMoveTreeForm } from '../../../../../../../../../../shared/RenameMoveTreeForm/RenameMoveTreeForm';
import type { Side } from '../../../../../../../../../../shared/Side/Side';
import { DeleteOpenTree } from './elements/DeleteOpenTree/DeleteOpenTree';
import { EditStartPositionDialog } from './elements/EditStartPositionDialog/EditStartPositionDialog';
import { TitleName } from './elements/TitleName/TitleName';
import './MoveTreeTitle.css';

type MoveTreeTitleProps = {
  id: string;
  name: string;
  side: Side;
  startFen: string | null;
  stopCountingAsUnsaved: () => void;
  refetch: () => Promise<unknown>;
};

export function MoveTreeTitle({
  id,
  name,
  side,
  startFen,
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
        // TODO 4000520a 2027-02-25: set to true once the new start saves.
        canEditStartPosition={false}
        startEdit={startEdit}
      />
      {editing === 'start_position' && (
        <EditStartPositionDialog
          name={name}
          side={side}
          startFen={startFen}
          onClose={closeEdit}
        />
      )}
    </div>
  );
}
