import { useId, useRef, useState } from 'react';
import { Modal } from '../../../../../../../../../../../../shared/Modal/Modal';
import type { Side } from '../../../../../../../../../../../../shared/Side/Side';
import { useStartPosition } from '../../../../../../../../../../../../shared/useStartPosition/useStartPosition';
import { EditStep } from './elements/EditStep/EditStep';
import { ReviewStep } from './elements/ReviewStep/ReviewStep';

type EditStartPositionDialogProps = {
  name: string;
  side: Side;
  startFen: string | null;
  onClose: () => void;
};

export function EditStartPositionDialog({
  name,
  side,
  startFen,
  onClose,
}: EditStartPositionDialogProps) {
  const titleId = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  const startPosition = useStartPosition(startFen);
  const [review, setReview] = useState<'open' | 'closed'>();

  // Closed rather than just unmounted, so focus returns to the menu button.
  const close = () => dialog.current?.close();

  return (
    <Modal ref={dialog} titleId={titleId} locked={false} wide onClose={onClose}>
      {review === 'open' ? (
        <ReviewStep
          treeName={name}
          titleId={titleId}
          side={side}
          fen={startPosition.shownFen}
          onBack={() => setReview('closed')}
          // TODO 4000520a 2027-02-25: remove the moves and save the new start.
          onConfirm={close}
        />
      ) : (
        <EditStep
          treeName={name}
          titleId={titleId}
          side={side}
          startPosition={startPosition}
          returnedFromReview={review === 'closed'}
          onCancel={close}
          onUpdate={() => setReview('open')}
        />
      )}
    </Modal>
  );
}
