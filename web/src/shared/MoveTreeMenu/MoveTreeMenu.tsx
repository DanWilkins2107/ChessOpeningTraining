import { RowMenu } from '../RowMenu/RowMenu';
import { BoardIcon } from './elements/BoardIcon/BoardIcon';
import { PencilIcon } from '../PencilIcon/PencilIcon';
import { BinIcon } from '../BinIcon/BinIcon';
import type { RowEdit } from '../RowEdit/RowEdit';

type MoveTreeMenuProps = {
  name: string;
  editJustClosed: boolean;
  canEditStartPosition?: boolean;
  startEdit: (editing: RowEdit) => void;
};

export function MoveTreeMenu({
  name,
  editJustClosed,
  canEditStartPosition = false,
  startEdit,
}: MoveTreeMenuProps) {
  return (
    <RowMenu
      name={name}
      lastClosed={editJustClosed ? 'edit' : undefined}
      actions={[
        {
          label: 'Rename',
          icon: <PencilIcon />,
          onClick: () => startEdit('rename'),
        },
        ...(canEditStartPosition
          ? [
              {
                label: 'Edit start position',
                icon: <BoardIcon />,
                onClick: () => startEdit('start_position'),
              },
            ]
          : []),
        {
          label: 'Delete',
          icon: <BinIcon />,
          variant: 'danger',
          onClick: () => startEdit('delete'),
        },
      ]}
    />
  );
}
