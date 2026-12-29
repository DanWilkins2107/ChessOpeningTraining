import { useId, useRef, useState } from 'react';
import { Modal } from '../../../../../../../../../../../../../../shared/Modal/Modal';
import { NewTreeCreated } from './elements/NewTreeCreated/NewTreeCreated';
import { NewTreeForm } from './elements/NewTreeForm/NewTreeForm';
import { RemovalMessage } from './elements/RemovalMessage/RemovalMessage';
import { useCreateFromLine } from './elements/useCreateFromLine/useCreateFromLine';
import type { NewTreeDialogControls } from '../../../../../../shared/NewTreeDialogControls/NewTreeDialogControls';
import type { SourceTree } from '../../shared/SourceTree/SourceTree';
import './NewTreeDialog.css';

type NewTreeDialogProps = {
  source: SourceTree;
  onRemoveFromLastMoveOf: NewTreeDialogControls['onRemoveFromLastMoveOf'];
  onClose: (created: boolean) => void;
};

export function NewTreeDialog({
  source: currentSource,
  onRemoveFromLastMoveOf,
  onClose,
}: NewTreeDialogProps) {
  const titleId = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  // As it was on opening, since removing the line changes the current one.
  const [source] = useState(currentSource);
  const {
    createMoveTree,
    pending,
    error,
    options,
    setOptions,
    removedMovesText,
    removalResult,
    created,
  } = useCreateFromLine(source, onRemoveFromLastMoveOf);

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
          options={options}
          onOptionsChange={setOptions}
          onCancel={close}
        />
      )}
    </Modal>
  );
}
