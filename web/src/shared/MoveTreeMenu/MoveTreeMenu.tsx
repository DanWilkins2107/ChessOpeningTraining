import { RowMenu } from '../RowMenu/RowMenu';
import { PencilIcon } from '../PencilIcon/PencilIcon';
import { BinIcon } from '../BinIcon/BinIcon';
import { TrainingSwitches } from './elements/TrainingSwitches/TrainingSwitches';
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
      settings={<TrainingSwitches name={name} />}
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
