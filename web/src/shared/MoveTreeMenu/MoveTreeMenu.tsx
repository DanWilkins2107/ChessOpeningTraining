import { useState } from 'react';
import { RowMenu } from '../RowMenu/RowMenu';
import { PencilIcon } from '../PencilIcon/PencilIcon';
import { BinIcon } from '../BinIcon/BinIcon';
import { GearIcon } from '../../pages/MoveTree/elements/MoveTreeDetails/elements/SavedMoveTreeEditor/elements/MoveTreeEditor/elements/EnginePanel/elements/GearIcon/GearIcon';
import { MoreSettingsDialog } from './elements/MoreSettingsDialog/MoreSettingsDialog';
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
  const [settingsOpen, setSettingsOpen] = useState(false);

  return (
    <>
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
            label: 'More settings',
            icon: <GearIcon />,
            onClick: () => setSettingsOpen(true),
          },
          {
            label: 'Delete',
            icon: <BinIcon />,
            variant: 'danger',
            onClick: () => startEdit('delete'),
          },
        ]}
      />
      {settingsOpen && (
        <MoreSettingsDialog
          name={name}
          onClose={() => setSettingsOpen(false)}
        />
      )}
    </>
  );
}
