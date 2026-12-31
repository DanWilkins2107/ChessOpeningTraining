import { useId, useRef } from 'react';
import { Button } from '../../../Button/Button';
import { Modal } from '../../../Modal/Modal';
import { TrainingSwitches } from '../TrainingSwitches/TrainingSwitches';
import './MoreSettingsDialog.css';

type MoreSettingsDialogProps = { name: string; onClose: () => void };

export function MoreSettingsDialog({ name, onClose }: MoreSettingsDialogProps) {
  const titleId = useId();
  const dialog = useRef<HTMLDialogElement>(null);

  return (
    <Modal ref={dialog} titleId={titleId} locked={false} onClose={onClose}>
      <h2 id={titleId} className="more-settings-title">
        More settings for {name}
      </h2>
      <TrainingSwitches name={name} />
      <Button disabled={false} onClick={() => dialog.current?.close()}>
        Done
      </Button>
    </Modal>
  );
}
