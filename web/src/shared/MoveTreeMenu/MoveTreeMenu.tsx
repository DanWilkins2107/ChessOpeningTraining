import { RowMenu } from '../RowMenu/RowMenu';
import { PencilIcon } from '../PencilIcon/PencilIcon';
import { BinIcon } from '../BinIcon/BinIcon';
import type { RowEdit } from '../RowEdit/RowEdit';

type MoveTreeMenuProps = {
  editPosition?: () => void;
  name: string;
  editJustClosed: boolean;
  startEdit: (editing: RowEdit) => void;
};

export function MoveTreeMenu({
  editPosition,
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
        ...(editPosition
          ? [
              {
                label: 'Edit start position',
                icon: (
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 18 18"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      d="M1 1h16v16H1zM2 2v7h7v7h7V9H9V2z"
                      fillRule="evenodd"
                    />
                  </svg>
                ),
                onClick: editPosition,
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
