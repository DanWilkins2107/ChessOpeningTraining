import { BinIcon } from '../../../../../../../../../../../../shared/BinIcon/BinIcon';
import type { NamedItem } from '../../../../../../../../shared/NamedItem/NamedItem';
import { NewSubfolderIcon } from '../../shared/NewSubfolderIcon/NewSubfolderIcon';
import { PencilIcon } from '../../../../../../../../../../../../shared/PencilIcon/PencilIcon';
import { PlusIcon } from '../../../../../../../../shared/PlusIcon/PlusIcon';
import { RowMenu } from '../../../../../../../../../../../../shared/RowMenu/RowMenu';

type FolderMenuProps = {
  folderName: string;
  lastClosed?: NamedItem | 'edit';
  onCreate: (item: NamedItem) => void;
  onRename: () => void;
  onDelete: () => void;
};

export function FolderMenu({
  folderName,
  lastClosed,
  onCreate,
  onRename,
  onDelete,
}: FolderMenuProps) {
  return (
    <RowMenu
      name={folderName}
      lastClosed={lastClosed}
      actions={[
        {
          label: 'New move tree',
          icon: <PlusIcon />,
          variant: 'touchOnly',
          onClick: () => onCreate('moveTree'),
        },
        {
          label: 'New folder',
          icon: <NewSubfolderIcon />,
          variant: 'touchOnly',
          onClick: () => onCreate('folder'),
        },
        { label: 'Rename', icon: <PencilIcon />, onClick: onRename },
        {
          label: 'Delete',
          icon: <BinIcon />,
          variant: 'danger',
          onClick: onDelete,
        },
      ]}
    />
  );
}
