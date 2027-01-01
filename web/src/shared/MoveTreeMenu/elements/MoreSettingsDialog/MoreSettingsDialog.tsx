import { useId, useRef } from 'react';
import { Button } from '../../../Button/Button';
import { Modal } from '../../../Modal/Modal';
import { TrainingSwitch } from './elements/TrainingSwitch/TrainingSwitch';
import './MoreSettingsDialog.css';

type Training = { yourMoves: boolean; opponentsMoves: boolean };

type MoreSettingsDialogProps = {
  name: string;
  training: Training;
  onTrainingChange: (training: Training) => void;
  onClose: () => void;
};

export function MoreSettingsDialog({
  name,
  training,
  onTrainingChange,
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
          checked={training.yourMoves}
          onChange={(yourMoves) => onTrainingChange({ ...training, yourMoves })}
        />
        <TrainingSwitch
          label="Train opponent's moves"
          checked={training.opponentsMoves}
          onChange={(opponentsMoves) =>
            onTrainingChange({ ...training, opponentsMoves })
          }
        />
      </div>
      <Button disabled={false} onClick={() => dialog.current?.close()}>
        Done
      </Button>
    </Modal>
  );
}
