import { useId, useRef, useState } from 'react';
import type { MoveNode } from '../../../../../../../../../../shared/MoveNode/MoveNode';
import type { Side } from '../../../../../../../../../../shared/Side/Side';
import { useCreateMoveTree } from '../../../../../../../../../../shared/useCreateMoveTree/useCreateMoveTree';
import { Modal } from './elements/Modal/Modal';
import { NewTreeCreated } from './elements/NewTreeCreated/NewTreeCreated';
import { NewTreeForm } from './elements/NewTreeForm/NewTreeForm';
import './NewTreeDialog.css';

type NewTreeDialogProps = {
  treeName: string;
  side: Side;
  startFen: string | null;
  folderId: string | null;
  tree: MoveNode[];
  line: string[];
  onClose: () => void;
};

export function NewTreeDialog({
  treeName,
  side,
  startFen,
  folderId,
  tree,
  line,
  onClose,
}: NewTreeDialogProps) {
  const titleId = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  const [created, setCreated] = useState<{ id: string; name: string }>();
  const { createMoveTree, pending, error } = useCreateMoveTree(setCreated);

  // Closed rather than just unmounted, so focus returns to the New tree tool.
  const close = () => dialog.current?.close();

  return (
    <Modal ref={dialog} titleId={titleId} locked={pending} onClose={onClose}>
      <h2 id={titleId} className="new-tree-dialog-title" aria-live="polite">
        {created ? `${created.name} has been created` : 'New move tree'}
      </h2>
      {created ? (
        <NewTreeCreated moveTreeId={created.id} onStay={close} />
      ) : (
        <NewTreeForm
          treeName={treeName}
          side={side}
          startFen={startFen}
          folderId={folderId}
          tree={tree}
          line={line}
          createMoveTree={createMoveTree}
          pending={pending}
          error={error}
          onCancel={close}
        />
      )}
    </Modal>
  );
}
