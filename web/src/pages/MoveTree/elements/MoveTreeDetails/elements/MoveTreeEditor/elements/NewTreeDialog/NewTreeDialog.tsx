import { useEffect, useId, useRef, useState } from 'react';
import type { Side } from '../../../../../../../../shared/Side/Side';
import { NewTreeCreated } from './elements/NewTreeCreated/NewTreeCreated';
import { NewTreeForm } from './elements/NewTreeForm/NewTreeForm';
import './NewTreeDialog.css';

type NewTreeDialogProps = {
  treeName: string;
  side: Side;
  folderId: string | null;
  line: string[];
  onClose: () => void;
};

export function NewTreeDialog({
  treeName,
  side,
  folderId,
  line,
  onClose,
}: NewTreeDialogProps) {
  const titleId = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  const pressedBackdrop = useRef(false);
  const [created, setCreated] = useState<{ id: string; name: string }>();

  useEffect(() => dialog.current?.showModal(), []);

  // Closed rather than just unmounted, so focus returns to the New tree tool.
  const close = () => dialog.current?.close();

  return (
    <dialog
      ref={dialog}
      className="new-tree-dialog"
      aria-labelledby={titleId}
      onClose={onClose}
      // Keeps the arrow keys from stepping through the moves behind.
      onKeyDown={(event) => event.stopPropagation()}
      // A press that starts inside, such as selecting the name, isn't a click
      // on the backdrop even if it ends there.
      onMouseDown={(event) => {
        pressedBackdrop.current = event.target === event.currentTarget;
      }}
      onClick={() => {
        if (pressedBackdrop.current) close();
      }}
    >
      <div className="new-tree-dialog-content">
        <h2 id={titleId} className="new-tree-dialog-title" aria-live="polite">
          {created ? `${created.name} has been created` : 'New move tree'}
        </h2>
        {created ? (
          <NewTreeCreated moveTreeId={created.id} onStay={close} />
        ) : (
          <NewTreeForm
            treeName={treeName}
            side={side}
            folderId={folderId}
            line={line}
            onCreated={setCreated}
            onCancel={close}
          />
        )}
      </div>
    </dialog>
  );
}
