import { useId, useRef } from 'react';
import { Button } from '../../../Button/Button';
import { Modal } from '../../../Modal/Modal';
import { TrainingSwitch } from './elements/TrainingSwitch/TrainingSwitch';
import './MoreSettingsDialog.css';

type MovesToTrain = { yourMoves: boolean; opponentsMoves: boolean };

type MoreSettingsDialogProps = {
  name: string;
  movesToTrain: MovesToTrain;
  onMovesToTrainChange: (movesToTrain: MovesToTrain) => void;
  onClose: () => void;
};

export function MoreSettingsDialog({
  name,
  movesToTrain,
  onMovesToTrainChange,
  onClose,
}: MoreSettingsDialogProps) {
  const titleId = useId();
  const dialog = useRef<HTMLDialogElement>(null);

  return (
    <Modal ref={dialog} titleId={titleId} locked={false} onClose={onClose}>
      <h2 id={titleId} className="more-settings-title">
        More settings for {name}
      </h2>
      <div className="more-settings-switches">
        <TrainingSwitch
          label="Train your moves"
          checked={movesToTrain.yourMoves}
          onChange={(yourMoves) =>
            onMovesToTrainChange({ ...movesToTrain, yourMoves })
          }
        />
        <TrainingSwitch
          label="Train opponent's moves"
          checked={movesToTrain.opponentsMoves}
          onChange={(opponentsMoves) =>
            onMovesToTrainChange({ ...movesToTrain, opponentsMoves })
          }
        />
      </div>
      <Button disabled={false} onClick={() => dialog.current?.close()}>
        Done
      </Button>
    </Modal>
  );
}
