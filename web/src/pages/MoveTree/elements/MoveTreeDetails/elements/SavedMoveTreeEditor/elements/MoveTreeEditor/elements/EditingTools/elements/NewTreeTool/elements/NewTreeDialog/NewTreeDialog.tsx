import { useId, useRef, useState } from 'react';
import { useCreateMoveTree } from '../../../../../../../../../../../../../../shared/useCreateMoveTree/useCreateMoveTree';
import { Modal } from '../../../../../../../../../../../../../../shared/Modal/Modal';
import { NewTreeCreated } from './elements/NewTreeCreated/NewTreeCreated';
import { NewTreeForm } from './elements/NewTreeForm/NewTreeForm';
import type { SourceTree } from '../../shared/SourceTree/SourceTree';
import './NewTreeDialog.css';

type NewTreeDialogProps = {
  source: SourceTree;
  onClose: (created: boolean) => void;
};

export function NewTreeDialog({ source, onClose }: NewTreeDialogProps) {
  const titleId = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  const [created, setCreated] = useState<{ id: string; name: string }>();
  const { createMoveTree, pending, error } = useCreateMoveTree(setCreated);

  // Closed rather than just unmounted, so focus returns to the New tree tool.
  const close = () => dialog.current?.close();

  return (
    <Modal
      ref={dialog}
      titleId={titleId}
      locked={pending}
      onClose={() => onClose(created !== undefined)}
    >
      <h2 id={titleId} className="new-tree-dialog-title" aria-live="polite">
        {created ? `${created.name} has been created` : 'New move tree'}
      </h2>
      {created ? (
        <NewTreeCreated moveTreeId={created.id} onStay={close} />
      ) : (
        <NewTreeForm
          source={source}
          createMoveTree={createMoveTree}
          pending={pending}
          error={error}
          onCancel={close}
        />
      )}
    </Modal>
  );
}
