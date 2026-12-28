import { useId, useRef, useState } from 'react';
import { Modal } from '../../../../../../../../../../../../../../shared/Modal/Modal';
import { NewTreeCreated } from './elements/NewTreeCreated/NewTreeCreated';
import { NewTreeForm } from './elements/NewTreeForm/NewTreeForm';
import { RemovalMessage } from './elements/RemovalMessage/RemovalMessage';
import { useCreateFromLine } from './elements/useCreateFromLine/useCreateFromLine';
import { lineRemoval } from './shared/lineRemoval/lineRemoval';
import type { NewTreeDialogControls } from '../../../../../../shared/NewTreeDialogControls/NewTreeDialogControls';
import type { SourceTree } from '../../shared/SourceTree/SourceTree';
import './NewTreeDialog.css';

type NewTreeDialogProps = {
  source: SourceTree;
  onRemoveLine: NewTreeDialogControls['onRemoveLine'];
  onClose: (created: boolean) => void;
};

export function NewTreeDialog({
  source: currentSource,
  onRemoveLine,
  onClose,
}: NewTreeDialogProps) {
  const titleId = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  // As it was on opening, since removing the line changes the current one.
  const [source] = useState(currentSource);
  const { lineToFirstRemovedMove, removedMovesText } = lineRemoval(source);
  const {
    createMoveTree,
    pending,
    error,
    removeLine,
    setRemoveLine,
    removalResult,
    created,
  } = useCreateFromLine(lineToFirstRemovedMove, onRemoveLine);

  // Closed rather than just unmounted, so focus returns to the New tree tool.
  const close = () => dialog.current?.close();

  return (
    <Modal
      ref={dialog}
      titleId={titleId}
      locked={pending}
      onClose={() => onClose(created !== undefined)}
    >
      <div className="new-tree-dialog-status" aria-live="polite">
        <h2 id={titleId} className="new-tree-dialog-title">
          {created ? `${created.name} has been created` : 'New move tree'}
        </h2>
        {removalResult && (
          <RemovalMessage
            result={removalResult}
            removedMovesText={removedMovesText}
            treeName={source.name}
          />
        )}
      </div>
      {created ? (
        <NewTreeCreated moveTreeId={created.id} onStay={close} />
      ) : (
        <NewTreeForm
          source={source}
          createMoveTree={createMoveTree}
          pending={pending}
          error={error}
          removeLine={removeLine}
          onRemoveLineChange={setRemoveLine}
          onCancel={close}
        />
      )}
    </Modal>
  );
}
