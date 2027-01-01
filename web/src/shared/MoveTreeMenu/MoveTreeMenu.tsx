import { useState } from 'react';
import { RowMenu } from '../RowMenu/RowMenu';
import { BoardIcon } from './elements/BoardIcon/BoardIcon';
import { PencilIcon } from '../PencilIcon/PencilIcon';
import { BinIcon } from '../BinIcon/BinIcon';
import { GearIcon } from '../GearIcon/GearIcon';
import { MoreSettingsDialog } from './elements/MoreSettingsDialog/MoreSettingsDialog';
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
  const [settingsDialog, setSettingsDialog] = useState<'open' | 'closed'>();
  // TODO 3ef942d8 2027-02-25: load and save these with the move tree.
  const [movesToTrain, setMovesToTrain] = useState({
    yourMoves: true,
    opponentsMoves: true,
  });
  const lastClosedEdit = editJustClosed ? 'edit' : undefined;

  return (
    <>
      <RowMenu
        name={name}
        lastClosed={settingsDialog === 'closed' ? 'settings' : lastClosedEdit}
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
                  onClick: () => {
                    // So closing this edit counts as the last thing closed.
                    setSettingsDialog(undefined);
                    startEdit('start_position');
                  },
                },
              ]
            : []),
          {
            label: 'More settings',
            icon: <GearIcon />,
            onClick: () => setSettingsDialog('open'),
          },
          {
            label: 'Delete',
            icon: <BinIcon />,
            variant: 'danger',
            onClick: () => startEdit('delete'),
          },
        ]}
      />
      {settingsDialog === 'open' && (
        <MoreSettingsDialog
          name={name}
          movesToTrain={movesToTrain}
          onMovesToTrainChange={setMovesToTrain}
          onClose={() => setSettingsDialog('closed')}
        />
      )}
    </>
  );
}
