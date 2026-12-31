import { RowMenu } from '../RowMenu/RowMenu';
import { PencilIcon } from '../PencilIcon/PencilIcon';
import { BinIcon } from '../BinIcon/BinIcon';
import type { RowEdit } from '../RowEdit/RowEdit';

type MoveTreeMenuProps = {
  name: string;
  editJustClosed: boolean;
  startEdit: (editing: RowEdit) => void;
};

export function MoveTreeMenu({
  name,
  editJustClosed,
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
