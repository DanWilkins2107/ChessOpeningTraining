import { useId, useRef, useState } from 'react';
import { useCreateMoveTree } from '../../../../../../../../../../../../../../shared/useCreateMoveTree/useCreateMoveTree';
import { Modal } from './elements/Modal/Modal';
import { NewTreeCreated } from './elements/NewTreeCreated/NewTreeCreated';
import { NewTreeForm } from './elements/NewTreeForm/NewTreeForm';
import { lineRemoval } from './shared/lineRemoval/lineRemoval';
import type { SourceTree } from '../../shared/SourceTree/SourceTree';
import './NewTreeDialog.css';

type NewTreeDialogProps = {
  source: SourceTree;
  onRemoveLines: (lines: string[][]) => void;
  onClose: () => void;
};

export function NewTreeDialog({
  source,
  onRemoveLines,
  onClose,
}: NewTreeDialogProps) {
  const titleId = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  const [created, setCreated] = useState<{ id: string; name: string }>();
  const [keepEarlier, setKeepEarlier] = useState(true);
  const [removeLine, setRemoveLine] = useState(false);
  const [removed, setRemoved] = useState<string>();
  const { createMoveTree, pending, error } = useCreateMoveTree((tree) => {
    setCreated(tree);
    if (!removeLine) return;
    const removal = lineRemoval(source, keepEarlier);
    if (removal.lines.length === 0) return;
    setRemoved(removal.removed);
    onRemoveLines(removal.lines);
  });

  // Closed rather than just unmounted, so focus returns to the New tree tool.
  const close = () => dialog.current?.close();

  return (
    <Modal ref={dialog} titleId={titleId} locked={pending} onClose={onClose}>
      <h2 id={titleId} className="new-tree-dialog-title" aria-live="polite">
        {created ? `${created.name} has been created` : 'New move tree'}
      </h2>
      {removed && (
        <p className="new-tree-dialog-removed">
          Removed {removed} from {source.name}.
        </p>
      )}
      {created ? (
        <NewTreeCreated moveTreeId={created.id} onStay={close} />
      ) : (
        <NewTreeForm
          source={source}
          createMoveTree={createMoveTree}
          pending={pending}
          error={error}
          keepEarlier={keepEarlier}
          onKeepEarlierChange={setKeepEarlier}
          removeLine={removeLine}
          onRemoveLineChange={setRemoveLine}
          onCancel={close}
        />
      )}
    </Modal>
  );
}
